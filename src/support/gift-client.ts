/**
 * Client logic of the support page (/ung-ho): read the amount, ask the gifts
 * API for a VietQR, show its SVG as an image and watch whether it was paid.
 * The API answers on this origin; nginx passes /api/gifts on to the server
 * that owns the money (infra/nginx/hoandat.com.conf).
 */
import type { Locale, StringKey } from "../i18n/strings";

export const MIN_AMOUNT = 5_000;
export const MAX_AMOUNT = 5_000_000;
export const DEFAULT_AMOUNT = 20_000;
/** The free-amount item of the gifts API. */
export const GIFT_ITEM_ID = "tuytam";

export const POLL_INTERVAL_MS = 4_000;
export const POLL_LIMIT_MS = 20 * 60_000;

const GIFT_CODE = /^TD[A-Z0-9]{5}$/;

export type AmountResult =
	| { ok: true; amount: number }
	| { ok: false; reason: "empty" | "invalid" | "min" | "max" };

/**
 * A whole number of VND, as people type it: "20000", "20.000", "20,000" or
 * "20 000". Separators must group thousands, so "20.5" is refused rather than
 * read as 205.
 */
export function parseAmount(raw: string): AmountResult {
	const text = raw.trim().replace(/\s*(đ|vnd|₫)$/i, "");
	if (text === "") return { ok: false, reason: "empty" };
	if (!/^(\d+|\d{1,3}([.,\s ]\d{3})+)$/.test(text)) {
		return { ok: false, reason: "invalid" };
	}
	const amount = Number(text.replace(/[.,\s ]/g, ""));
	if (!Number.isSafeInteger(amount)) return { ok: false, reason: "invalid" };
	if (amount < MIN_AMOUNT) return { ok: false, reason: "min" };
	if (amount > MAX_AMOUNT) return { ok: false, reason: "max" };
	return { ok: true, amount };
}

const NUMBER_LOCALE: Readonly<Record<Locale, string>> = {
	en: "en-US",
	vi: "vi-VN",
	"zh-CN": "zh-CN",
};

/** "20.000 đ", "20,000 VND": `currency` is the page's own word for the unit. */
export function formatAmount(
	amount: number,
	locale: Locale,
	currency: string,
): string {
	return `${new Intl.NumberFormat(NUMBER_LOCALE[locale]).format(amount)} ${currency}`;
}

/**
 * The QR the API draws, as an image address: the SVG text is only ever an
 * image source (base64 of its UTF-8 bytes), never markup put into the page.
 */
export function svgDataUri(svg: string): string {
	const bytes = new TextEncoder().encode(svg);
	let binary = "";
	// Chunks keep String.fromCharCode under the engine's argument limit.
	for (let start = 0; start < bytes.length; start += 0x8000) {
		binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000));
	}
	return `data:image/svg+xml;base64,${btoa(binary)}`;
}

export interface Gift {
	code: string;
	amount: number;
	content: string;
	qrSvg: string;
	bank: string;
	accountNumber: string;
	accountName: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null;
}

function nonEmptyString(value: unknown): value is string {
	return typeof value === "string" && value.trim() !== "";
}

/** The 200 answer of POST /api/gifts, or null when it is not one. */
export function readGift(body: unknown): Gift | null {
	if (!isRecord(body)) return null;
	const { code, amount, content, qrSvg, bank, accountNumber, accountName } =
		body;
	if (
		typeof code !== "string" ||
		!GIFT_CODE.test(code) ||
		typeof amount !== "number" ||
		!Number.isInteger(amount) ||
		!nonEmptyString(content) ||
		typeof qrSvg !== "string" ||
		!qrSvg.trimStart().startsWith("<svg") ||
		!nonEmptyString(bank) ||
		!nonEmptyString(accountNumber) ||
		!nonEmptyString(accountName)
	) {
		return null;
	}
	return { code, amount, content, qrSvg, bank, accountNumber, accountName };
}

export type GiftFailure =
	| { kind: "http"; status: number; serverError?: string }
	| { kind: "network" }
	| { kind: "invalid" };

export type CreateGiftResult =
	| { ok: true; gift: Gift }
	| { ok: false; failure: GiftFailure };

type Fetch = typeof fetch;

async function jsonOf(response: Response): Promise<unknown> {
	try {
		return await response.json();
	} catch {
		return null;
	}
}

export async function createGift(
	amount: number,
	fetchImpl: Fetch = fetch,
): Promise<CreateGiftResult> {
	let response: Response;
	try {
		response = await fetchImpl("/api/gifts", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ itemId: GIFT_ITEM_ID, amount }),
		});
	} catch {
		return { ok: false, failure: { kind: "network" } };
	}
	const body = await jsonOf(response);
	if (!response.ok) {
		const serverError =
			isRecord(body) && nonEmptyString(body.error) ? body.error : undefined;
		return {
			ok: false,
			failure: { kind: "http", status: response.status, serverError },
		};
	}
	const gift = readGift(body);
	return gift
		? { ok: true, gift }
		: { ok: false, failure: { kind: "invalid" } };
}

export type GiftStatus = "pending" | "paid" | "unknown";

/** The status of a gift, or null when this check failed (try again next time). */
export async function fetchGiftStatus(
	code: string,
	fetchImpl: Fetch = fetch,
): Promise<GiftStatus | null> {
	if (!GIFT_CODE.test(code)) return "unknown";
	try {
		const response = await fetchImpl(`/api/gifts/${code}`, {
			cache: "no-store",
		});
		if (!response.ok) return null;
		const body = await jsonOf(response);
		const status = isRecord(body) ? body.status : undefined;
		return status === "pending" || status === "paid" || status === "unknown"
			? status
			: null;
	} catch {
		return null;
	}
}

export type PollOutcome = "paid" | "unknown" | "timeout";

/**
 * After one check: stop on paid or unknown, stop once the time is up, keep
 * going otherwise (pending, or a check that failed on the way).
 */
export function pollStep(
	status: GiftStatus | null,
	elapsedMs: number,
): PollOutcome | "continue" {
	if (status === "paid" || status === "unknown") return status;
	if (elapsedMs >= POLL_LIMIT_MS) return "timeout";
	return "continue";
}

/**
 * Checks every POLL_INTERVAL_MS until pollStep says stop, then calls onDone
 * once. The returned function stops the watch without calling onDone.
 */
export function watchGift(
	check: () => Promise<GiftStatus | null>,
	onDone: (outcome: PollOutcome) => void,
): () => void {
	const startedAt = Date.now();
	let stopped = false;
	let timer: ReturnType<typeof setTimeout> | undefined;

	const tick = async (): Promise<void> => {
		const status = await check().catch(() => null);
		if (stopped) return;
		const step = pollStep(status, Date.now() - startedAt);
		if (step === "continue") {
			timer = setTimeout(() => void tick(), POLL_INTERVAL_MS);
			return;
		}
		stopped = true;
		onDone(step);
	};

	timer = setTimeout(() => void tick(), POLL_INTERVAL_MS);
	return () => {
		stopped = true;
		clearTimeout(timer);
	};
}

/** The server's own words go to Vietnamese readers only, and never a backend name. */
const BACKEND_NAME = /ti[eể]u\s*[dđ][eệ]|tieude/i;

export type ErrorMessage = { key: StringKey } | { text: string };

export function giftErrorMessage(
	failure: GiftFailure,
	locale: Locale,
): ErrorMessage {
	if (failure.kind !== "http" || failure.status >= 500) {
		return { key: "support.error.server" };
	}
	if (failure.status !== 400 && failure.status !== 429) {
		return { key: "support.error.server" };
	}
	const { serverError } = failure;
	if (locale === "vi" && serverError && !BACKEND_NAME.test(serverError)) {
		return { text: serverError };
	}
	return {
		key: failure.status === 429 ? "support.error.busy" : "support.error.amount",
	};
}
