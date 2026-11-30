import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	type GiftStatus,
	POLL_INTERVAL_MS,
	POLL_LIMIT_MS,
	createGift,
	fetchGiftStatus,
	formatAmount,
	giftErrorMessage,
	parseAmount,
	pollStep,
	readGift,
	svgDataUri,
	watchGift,
} from "./gift-client";

const SVG =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29"><path fill="#ffffff" d="M0 0h29v29H0z"/></svg>';

const GIFT = {
	code: "TDAB123",
	amount: 20_000,
	content: "SEVQR X TDAB123",
	qrSvg: SVG,
	bank: "VietinBank",
	accountNumber: "0123456789",
	accountName: "NGUYEN VAN A",
};

function respond(status: number, body: unknown): typeof fetch {
	return vi.fn(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { "Content-Type": "application/json" },
			}),
	) as unknown as typeof fetch;
}

describe("parseAmount", () => {
	it("reads whole VND as people type it", () => {
		for (const [raw, amount] of [
			["20000", 20_000],
			["20.000", 20_000],
			["20,000", 20_000],
			["20 000", 20_000],
			[" 1.500.000 đ ", 1_500_000],
			["5000", 5_000],
			["5.000.000", 5_000_000],
		] as const) {
			expect(parseAmount(raw), raw).toEqual({ ok: true, amount });
		}
	});

	it("refuses what is not a whole amount", () => {
		for (const raw of ["20.5", "2.00", "abc", "-5000", "1e5", "20000.50"]) {
			expect(parseAmount(raw), raw).toEqual({ ok: false, reason: "invalid" });
		}
		expect(parseAmount("   ")).toEqual({ ok: false, reason: "empty" });
	});

	it("keeps the amount between 5,000 and 5,000,000", () => {
		expect(parseAmount("4999")).toEqual({ ok: false, reason: "min" });
		expect(parseAmount("0")).toEqual({ ok: false, reason: "min" });
		expect(parseAmount("5000001")).toEqual({ ok: false, reason: "max" });
		expect(parseAmount("99999999999999999999")).toEqual({
			ok: false,
			reason: "invalid",
		});
	});
});

describe("formatAmount", () => {
	it("groups digits the way each language writes them", () => {
		expect(formatAmount(20_000, "vi", "đ")).toBe("20.000 đ");
		expect(formatAmount(20_000, "en", "VND")).toBe("20,000 VND");
		expect(formatAmount(1_500_000, "zh-CN", "越南盾")).toBe("1,500,000 越南盾");
	});
});

describe("svgDataUri", () => {
	it("is the base64 of the SVG's UTF-8 bytes", () => {
		const uri = svgDataUri(SVG);
		expect(uri.startsWith("data:image/svg+xml;base64,")).toBe(true);
		const encoded = uri.slice("data:image/svg+xml;base64,".length);
		expect(Buffer.from(encoded, "base64").toString("utf8")).toBe(SVG);
	});

	it("keeps characters outside Latin-1 intact", () => {
		const svg = "<svg><title>Mã QR ☕ 二维码</title></svg>";
		const encoded = svgDataUri(svg).split(",")[1] ?? "";
		expect(Buffer.from(encoded, "base64").toString("utf8")).toBe(svg);
	});

	it("handles an SVG larger than one chunk", () => {
		const svg = `<svg>${"<path d='M0 0h1v1H0z'/>".repeat(4000)}</svg>`;
		const encoded = svgDataUri(svg).split(",")[1] ?? "";
		expect(Buffer.from(encoded, "base64").toString("utf8")).toBe(svg);
	});
});

describe("readGift", () => {
	it("takes a complete answer", () => {
		expect(readGift(GIFT)).toEqual(GIFT);
	});

	it("refuses an answer missing or bending a field", () => {
		expect(readGift(null)).toBeNull();
		expect(readGift({ ...GIFT, code: "XX12345" })).toBeNull();
		expect(readGift({ ...GIFT, amount: 20_000.5 })).toBeNull();
		expect(
			readGift({ ...GIFT, qrSvg: "<script>alert(1)</script>" }),
		).toBeNull();
		expect(readGift({ ...GIFT, accountNumber: "" })).toBeNull();
	});
});

describe("createGift", () => {
	it("posts the free-amount item and returns the gift", async () => {
		const fetchImpl = respond(200, GIFT);
		expect(await createGift(20_000, fetchImpl)).toEqual({
			ok: true,
			gift: GIFT,
		});
		expect(fetchImpl).toHaveBeenCalledWith(
			"/api/gifts",
			expect.objectContaining({
				method: "POST",
				body: JSON.stringify({ itemId: "tuytam", amount: 20_000 }),
			}),
		);
	});

	it("reports the status and the server's words on refusal", async () => {
		expect(
			await createGift(20_000, respond(429, { error: "Chậm lại" })),
		).toEqual({
			ok: false,
			failure: { kind: "http", status: 429, serverError: "Chậm lại" },
		});
		const broken = vi.fn(async () => new Response("<html>", { status: 502 }));
		expect(await createGift(20_000, broken as unknown as typeof fetch)).toEqual(
			{
				ok: false,
				failure: { kind: "http", status: 502, serverError: undefined },
			},
		);
	});

	it("tells a network failure and a strange answer apart", async () => {
		const offline = vi.fn(async () => {
			throw new TypeError("Failed to fetch");
		});
		expect(
			await createGift(20_000, offline as unknown as typeof fetch),
		).toEqual({
			ok: false,
			failure: { kind: "network" },
		});
		expect(await createGift(20_000, respond(200, { code: "TD" }))).toEqual({
			ok: false,
			failure: { kind: "invalid" },
		});
	});
});

describe("fetchGiftStatus", () => {
	it("reads the status of a code", async () => {
		const fetchImpl = respond(200, { status: "paid" });
		expect(await fetchGiftStatus("TDAB123", fetchImpl)).toBe("paid");
		expect(fetchImpl).toHaveBeenCalledWith(
			"/api/gifts/TDAB123",
			expect.objectContaining({ cache: "no-store" }),
		);
	});

	it("is null when a check fails, so the next one tries again", async () => {
		expect(await fetchGiftStatus("TDAB123", respond(502, {}))).toBeNull();
		expect(
			await fetchGiftStatus("TDAB123", respond(200, { status: "lost" })),
		).toBeNull();
	});

	it("never asks about a malformed code", async () => {
		const fetchImpl = respond(200, { status: "paid" });
		expect(await fetchGiftStatus("../x", fetchImpl)).toBe("unknown");
		expect(fetchImpl).not.toHaveBeenCalled();
	});
});

describe("pollStep", () => {
	it("stops on paid or unknown, at any time", () => {
		expect(pollStep("paid", 0)).toBe("paid");
		expect(pollStep("unknown", 1_000)).toBe("unknown");
	});

	it("keeps going while pending or after a failed check, until 20 minutes", () => {
		expect(pollStep("pending", POLL_LIMIT_MS - 1)).toBe("continue");
		expect(pollStep(null, 60_000)).toBe("continue");
		expect(pollStep("pending", POLL_LIMIT_MS)).toBe("timeout");
		expect(pollStep(null, POLL_LIMIT_MS + 1)).toBe("timeout");
	});
});

describe("watchGift", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});
	afterEach(() => {
		vi.useRealTimers();
	});

	it("checks every 4 s and stops once paid", async () => {
		const answers: GiftStatus[] = ["pending", "pending", "paid"];
		const check = vi.fn(async () => answers.shift() ?? "pending");
		const onDone = vi.fn();
		watchGift(check, onDone);

		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS - 1);
		expect(check).not.toHaveBeenCalled();
		await vi.advanceTimersByTimeAsync(1);
		expect(check).toHaveBeenCalledTimes(1);
		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 2);
		expect(check).toHaveBeenCalledTimes(3);
		expect(onDone).toHaveBeenCalledWith("paid");
		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 5);
		expect(check).toHaveBeenCalledTimes(3);
		expect(onDone).toHaveBeenCalledTimes(1);
	});

	it("gives up after 20 minutes, failed checks included", async () => {
		let calls = 0;
		const check = vi.fn(async () => {
			calls++;
			if (calls % 2) throw new Error("offline");
			return "pending" as const;
		});
		const onDone = vi.fn();
		watchGift(check, onDone);

		await vi.advanceTimersByTimeAsync(POLL_LIMIT_MS - POLL_INTERVAL_MS);
		expect(onDone).not.toHaveBeenCalled();
		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS);
		expect(onDone).toHaveBeenCalledWith("timeout");
		expect(check).toHaveBeenCalledTimes(POLL_LIMIT_MS / POLL_INTERVAL_MS);
	});

	it("stops on an unknown code", async () => {
		const onDone = vi.fn();
		watchGift(async () => "unknown", onDone);
		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS);
		expect(onDone).toHaveBeenCalledWith("unknown");
	});

	it("stops quietly when asked, even with a check on the way", async () => {
		let release: (status: GiftStatus) => void = () => undefined;
		const check = vi.fn(
			() =>
				new Promise<GiftStatus>((resolve) => {
					release = resolve;
				}),
		);
		const onDone = vi.fn();
		const stop = watchGift(check, onDone);
		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS);
		stop();
		release("paid");
		await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 3);
		expect(check).toHaveBeenCalledTimes(1);
		expect(onDone).not.toHaveBeenCalled();
	});
});

describe("giftErrorMessage", () => {
	const http = (status: number, serverError?: string) =>
		({ kind: "http", status, serverError }) as const;

	it("shows the server's Vietnamese words to Vietnamese readers only", () => {
		expect(giftErrorMessage(http(429, "Bạn gửi nhanh quá"), "vi")).toEqual({
			text: "Bạn gửi nhanh quá",
		});
		expect(giftErrorMessage(http(429, "Bạn gửi nhanh quá"), "en")).toEqual({
			key: "support.error.busy",
		});
		expect(giftErrorMessage(http(400, "Số tiền sai"), "zh-CN")).toEqual({
			key: "support.error.amount",
		});
	});

	it("never shows the name of the backend", () => {
		expect(
			giftErrorMessage(http(400, "Sửa lại giúp Tiểu Đệ nha."), "vi"),
		).toEqual({ key: "support.error.amount" });
	});

	it("has one friendly line for server trouble and lost connections", () => {
		for (const failure of [
			http(500),
			http(502, "Bad gateway"),
			http(404),
			{ kind: "network" } as const,
			{ kind: "invalid" } as const,
		]) {
			expect(giftErrorMessage(failure, "vi")).toEqual({
				key: "support.error.server",
			});
		}
	});
});
