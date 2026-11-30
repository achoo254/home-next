import "../styles/fonts.css";
import "../styles/tokens.css";
import "../styles/main.css";
import "../styles/support.css";
import { SUPPORT_PAGE } from "../i18n/apply-locale";
import { startPageLocale } from "../i18n/page-locale";
import { type Locale, STRINGS, type StringKey } from "../i18n/strings";
import {
	type ErrorMessage,
	type Gift,
	type PollOutcome,
	createGift,
	fetchGiftStatus,
	formatAmount,
	giftErrorMessage,
	parseAmount,
	svgDataUri,
	watchGift,
} from "./gift-client";

/** Everything the page shows that is not fixed text: re-drawn on every change. */
interface View {
	busy: boolean;
	error: ErrorMessage | null;
	gift: Gift | null;
	status: StringKey | null;
}

const OUTCOME_TEXT: Readonly<Record<PollOutcome, StringKey>> = {
	paid: "support.status.paid",
	timeout: "support.status.timeout",
	unknown: "support.status.unknown",
};

const COPIED_FOR_MS = 2_000;

function required<T extends Element>(selector: string): T {
	const element = document.querySelector<T>(selector);
	if (!element) throw new Error(`support page has no ${selector}`);
	return element;
}

const form = required<HTMLFormElement>("[data-gift-form]");
const input = required<HTMLInputElement>("#gift-amount");
const submit = required<HTMLButtonElement>("[data-gift-submit]");
const errorLine = required<HTMLElement>("[data-gift-error]");
const result = required<HTMLElement>("[data-gift-result]");
const qrBox = required<HTMLElement>("[data-gift-qr]");
const statusLine = required<HTMLElement>("[data-gift-status]");
const copyError = required<HTMLElement>("[data-copy-error]");
const values = {
	amount: required<HTMLElement>("[data-gift-amount]"),
	content: required<HTMLElement>("[data-gift-content]"),
	bank: required<HTMLElement>("[data-gift-bank]"),
	account: required<HTMLElement>("[data-gift-account]"),
	name: required<HTMLElement>("[data-gift-name]"),
};

let view: View = { busy: false, error: null, gift: null, status: null };
let stopWatch: (() => void) | null = null;
let locale: Locale = startPageLocale(SUPPORT_PAGE, (picked) => {
	locale = picked;
	render();
});

function text(key: StringKey): string {
	return STRINGS[locale][key];
}

function render(): void {
	const { busy, error, gift, status } = view;
	submit.disabled = busy;
	submit.textContent = text(busy ? "support.busy" : "support.submit");
	form.setAttribute("aria-busy", String(busy));

	errorLine.hidden = error === null;
	errorLine.textContent =
		error === null ? "" : "key" in error ? text(error.key) : error.text;
	input.setAttribute("aria-invalid", String(error !== null && !gift));

	result.hidden = gift === null;
	if (gift) {
		values.amount.textContent = formatAmount(
			gift.amount,
			locale,
			text("support.currency"),
		);
		values.content.textContent = gift.content;
		values.bank.textContent = gift.bank;
		values.account.textContent = gift.accountNumber;
		values.name.textContent = gift.accountName;
	}
	statusLine.textContent = status === null ? "" : text(status);
	statusLine.classList.toggle("is-paid", status === "support.status.paid");
}

function update(change: Partial<View>): void {
	view = { ...view, ...change };
	render();
}

/** The QR as an image built from the API's SVG text, never as markup. */
function showQr(gift: Gift): void {
	const image = document.createElement("img");
	image.className = "support-qr-img";
	image.width = 240;
	image.height = 240;
	image.setAttribute("data-i18n-alt", "support.qr.alt");
	image.alt = text("support.qr.alt");
	image.src = svgDataUri(gift.qrSvg);
	qrBox.replaceChildren(image);
}

async function requestGift(amount: number): Promise<void> {
	stopWatch?.();
	stopWatch = null;
	update({ busy: true, error: null });
	const created = await createGift(amount);
	if (!created.ok) {
		update({
			busy: false,
			error: giftErrorMessage(created.failure, locale),
			gift: null,
			status: null,
		});
		return;
	}
	const { gift } = created;
	showQr(gift);
	copyError.hidden = true;
	update({ busy: false, gift, status: "support.status.waiting" });
	result.scrollIntoView({ block: "nearest" });
	stopWatch = watchGift(
		() => fetchGiftStatus(gift.code),
		(outcome) => {
			stopWatch = null;
			update({ status: OUTCOME_TEXT[outcome] });
		},
	);
}

form.addEventListener("submit", (event) => {
	event.preventDefault();
	if (view.busy) return;
	const parsed = parseAmount(input.value);
	if (!parsed.ok) {
		update({ error: { key: "support.error.amount" } });
		input.focus();
		return;
	}
	void requestGift(parsed.amount);
});

/** What each copy button puts on the clipboard: plain digits for the amount. */
function copyValue(kind: string | null, gift: Gift): string | null {
	if (kind === "amount") return String(gift.amount);
	if (kind === "content") return gift.content;
	if (kind === "account") return gift.accountNumber;
	return null;
}

for (const button of document.querySelectorAll<HTMLButtonElement>(
	"[data-copy]",
)) {
	button.addEventListener("click", async () => {
		const gift = view.gift;
		const value = gift && copyValue(button.getAttribute("data-copy"), gift);
		if (!value) return;
		try {
			await navigator.clipboard.writeText(value);
		} catch {
			copyError.hidden = false;
			return;
		}
		copyError.hidden = true;
		button.textContent = text("support.copied");
		button.classList.add("is-copied");
		setTimeout(() => {
			button.textContent = text("support.copy");
			button.classList.remove("is-copied");
		}, COPIED_FOR_MS);
	});
}

render();
