import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
	localeFromQuery,
	pathOfLocale,
	searchWithoutLang,
} from "../i18n/apply-locale";
import { PRERENDERED_LOCALES, localePage } from "../i18n/locale-page";
import { LOCALES, STRINGS, isStringKey } from "../i18n/strings";

const read = (path: string): string =>
	readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
const home = read("../../index.html");
const page = read("../../ung-ho/index.html");

const footerOf = (html: string): string =>
	html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));

describe("support page", () => {
	it("has a string for every key it uses and ships them in English", () => {
		const used = [...page.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)].map(
			(match) => match[1] ?? "",
		);
		expect(used.length).toBeGreaterThan(20);
		for (const key of used) expect(isStringKey(key), key).toBe(true);
		for (const match of page.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]+)</g)) {
			const key = match[1] ?? "";
			const text = (match[2] ?? "").replace(/\s+/g, " ").trim();
			if (isStringKey(key)) expect(text, key).toBe(STRINGS.en[key]);
		}
	});

	it("has the same footer as the home page, with the support link", () => {
		expect(footerOf(page)).toBe(footerOf(home));
		expect(footerOf(home)).toContain(
			'href="/ung-ho" data-i18n-href="footer.support.url" data-i18n="footer.support">Support ☕<',
		);
		expect(STRINGS.vi["footer.support"]).toBe("Ủng hộ ☕");
		expect(STRINGS["zh-CN"]["footer.support"]).toBe("支持 ☕");
		for (const locale of LOCALES) {
			expect(STRINGS[locale]["footer.support.url"]).toBe(
				pathOfLocale(locale, "ung-ho"),
			);
			expect(STRINGS[locale]["nav.home.url"]).toBe(pathOfLocale(locale));
		}
	});

	it("never names the backend, and has no inline script or style", () => {
		const texts = [page, ...LOCALES.flatMap((l) => Object.values(STRINGS[l]))];
		for (const text of texts) expect(text).not.toMatch(/ti[eể]u\s*[dđ][eệ]/i);
		expect(page).not.toMatch(/<script(?![^>]*\ssrc=)/);
		expect(page).not.toMatch(/<style|\sstyle="/);
	});

	for (const locale of PRERENDERED_LOCALES) {
		it(`is written in ${locale} at ${pathOfLocale(locale, "ung-ho")}`, () => {
			const built = localePage(page, locale, "ung-ho");
			const url = `https://hoandat.com${pathOfLocale(locale, "ung-ho")}`;
			expect(built).toContain(`<html lang="${locale}"`);
			expect(built).toContain(
				`>${STRINGS[locale]["support.meta.title"]}</title>`,
			);
			expect(built).toContain(`<link rel="canonical" href="${url}">`);
			expect(built).toContain(
				`<meta property="og:description" content="${STRINGS[locale]["support.meta.description"]}">`,
			);
			expect(built).toContain(`>${STRINGS[locale]["support.submit"]}<`);
			expect(built).toContain(
				`href="${pathOfLocale(locale, "ung-ho")}" data-i18n-href="footer.support.url"`,
			);
		});
	}
});

describe("?lang= in a link", () => {
	it("asks for a language the site has", () => {
		expect(localeFromQuery("?utm_source=kb&lang=vi")).toBe("vi");
		expect(localeFromQuery("?lang=zh-CN")).toBe("zh-CN");
		expect(localeFromQuery("?lang=fr")).toBeNull();
		expect(localeFromQuery("")).toBeNull();
	});

	it("leaves the address once the path names the language", () => {
		expect(
			searchWithoutLang("?utm_source=kb&utm_medium=support_card&lang=vi"),
		).toBe("?utm_source=kb&utm_medium=support_card");
		expect(searchWithoutLang("?lang=en")).toBe("");
		expect(searchWithoutLang("")).toBe("");
	});
});
