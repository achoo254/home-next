import { parseHTML } from "linkedom";
import { applyLocale, pathOfLocale } from "./apply-locale";
import { LOCALES, type Locale, STRINGS, isStringKey } from "./strings";

export const SITE_ORIGIN = "https://hoandat.com";

/** The languages written as their own page at build time; English is index.html itself. */
export const PRERENDERED_LOCALES: readonly Exclude<Locale, "en">[] =
	LOCALES.filter((locale): locale is Exclude<Locale, "en"> => locale !== "en");

function setAttribute(
	document: Document,
	selector: string,
	name: string,
	value: string,
): void {
	const element = document.querySelector(selector);
	if (!element) throw new Error(`index.html has no ${selector}`);
	element.setAttribute(name, value);
}

function keyOf(document: Document, selector: string, attribute: string) {
	const key = document.querySelector(selector)?.getAttribute(attribute) ?? "";
	if (!isStringKey(key)) throw new Error(`${selector} has no string key`);
	return key;
}

/**
 * The page of one language (/vi/, /zh-CN/, /vi/ung-ho) written at build time
 * from a built page: the same swap the browser makes (applyLocale), plus the
 * head tags search engines and link previews read, so the page is in that
 * language without running JS. `page` is "" for the home page; the title and
 * description keys come from the page's own `<title>` and description tag.
 */
export function localePage(
	sourceHtml: string,
	locale: Locale,
	page = "",
): string {
	const { document } = parseHTML(sourceHtml) as unknown as {
		document: Document;
	};
	const titleKey = keyOf(document, "title", "data-i18n");
	const descriptionKey = keyOf(
		document,
		'meta[name="description"]',
		"data-i18n-content",
	);
	applyLocale(document, locale);
	const strings = STRINGS[locale];
	const url = `${SITE_ORIGIN}${pathOfLocale(locale, page)}`;
	setAttribute(document, 'link[rel="canonical"]', "href", url);
	setAttribute(document, 'meta[property="og:url"]', "content", url);
	setAttribute(
		document,
		'meta[property="og:title"]',
		"content",
		strings[titleKey],
	);
	setAttribute(
		document,
		'meta[property="og:description"]',
		"content",
		strings[descriptionKey],
	);
	return `<!doctype html>\n${document.documentElement.outerHTML}\n`;
}
