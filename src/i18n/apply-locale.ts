import {
	type LocalePreferenceOptions,
	readPreferences,
	writePreference,
} from "@achoo254/app-shell/preferences";
import { LOCALES, type Locale, STRINGS, isStringKey } from "./strings";

/**
 * The language is the `hd_lang` cookie every hoandat.com app shares, so a
 * choice made here or in another app holds everywhere. The page's own older
 * key is still read until the visitor picks again.
 */
const PREFERENCE_OPTIONS: LocalePreferenceOptions<Locale> = {
	domain: "hoandat.com",
	legacyLangKey: "hoandat-home-locale",
	// Without its locales the shared shell accepts only vi and en, so a
	// 中文 picked here or in another app would read back as nothing.
	locales: LOCALES,
};

export function isLocale(value: string | null): value is Locale {
	return value !== null && (LOCALES as readonly string[]).includes(value);
}

/**
 * The saved choice wins; otherwise the first browser language the page has
 * (any Chinese tag reads Simplified Chinese), English for everyone else.
 */
export function pickInitialLocale(
	saved: string | null,
	browserLanguages: readonly string[],
): Locale {
	if (isLocale(saved)) return saved;
	for (const tag of browserLanguages) {
		const language = tag.toLowerCase().split("-")[0];
		if (language === "vi") return "vi";
		if (language === "en") return "en";
		if (language === "zh") return "zh-CN";
	}
	return "en";
}

/**
 * A language asked for in the address (`?lang=vi`, as the support card of
 * the other apps links here), or null when there is none we have.
 */
export function localeFromQuery(search: string): Locale | null {
	const asked = new URLSearchParams(search).get("lang");
	return isLocale(asked) ? asked : null;
}

/** The query without `lang`, once the path itself names the language. */
export function searchWithoutLang(search: string): string {
	const params = new URLSearchParams(search);
	params.delete("lang");
	const rest = params.toString();
	return rest ? `?${rest}` : "";
}

export function readSavedLocale(): string | null {
	return readPreferences(PREFERENCE_OPTIONS).lang ?? null;
}

export function saveLocale(locale: Locale): void {
	writePreference("lang", locale, PREFERENCE_OPTIONS);
}

/**
 * Swaps every `data-i18n` text (the `<title>` included) and every
 * `data-i18n-<attr>` attribute. Unknown keys are left as shipped so a typo
 * never blanks the page.
 */
export function applyLocale(root: Document, locale: Locale): void {
	const strings = STRINGS[locale];
	root.documentElement.lang = locale;

	for (const element of root.querySelectorAll<HTMLElement>("[data-i18n]")) {
		// getAttribute rather than dataset: the build runs this on linkedom too (locale-page.ts).
		const key = element.getAttribute("data-i18n") ?? "";
		if (isStringKey(key)) element.textContent = strings[key];
	}

	for (const attribute of ["aria-label", "alt", "content", "href"] as const) {
		const dataName = `data-i18n-${attribute}`;
		for (const element of root.querySelectorAll(`[${dataName}]`)) {
			const key = element.getAttribute(dataName) ?? "";
			if (isStringKey(key)) element.setAttribute(attribute, strings[key]);
		}
	}

	// One switch per language, each written in its own language; the one of
	// the page shown is hidden.
	// toggleAttribute rather than .hidden: the build runs this on linkedom too.
	for (const button of root.querySelectorAll("[data-locale-switch]")) {
		button.toggleAttribute(
			"hidden",
			button.getAttribute("data-locale-switch") === locale,
		);
	}
}

/**
 * Wires every language switch of the page: a pick is stored in the shared
 * `hd_lang` cookie, the page swaps to it and `onChange` hears it (address,
 * guide bot).
 */
export function mountLocaleSwitches(
	root: Document,
	initial: Locale,
	onChange: (locale: Locale) => void,
): void {
	let current = initial;
	for (const button of root.querySelectorAll("[data-locale-switch]")) {
		button.addEventListener("click", () => {
			const picked = button.getAttribute("data-locale-switch");
			if (!isLocale(picked) || picked === current) return;
			current = picked;
			saveLocale(picked);
			applyLocale(root, picked);
			onChange(picked);
		});
	}
}

/** Where each language's page lives: English at the root, the others under their tag. */
export const LOCALE_PATHS: Readonly<Record<Locale, string>> = {
	en: "/",
	vi: "/vi/",
	"zh-CN": "/zh-CN/",
};

/** The language of the page at `pathname`: /vi/ and /zh-CN/ are their own, everything else English. */
export function localeFromPath(pathname: string): Locale {
	for (const locale of LOCALES) {
		const path = LOCALE_PATHS[locale];
		if (path === "/") continue;
		if (pathname === path.slice(0, -1) || pathname.startsWith(path)) {
			return locale;
		}
	}
	return "en";
}

/** Pages other than the home page live under each language's path. */
export const SUPPORT_PAGE = "ung-ho";

/** The address of `page` ("" is the home page) in a language: /, /vi/, /vi/ung-ho. */
export function pathOfLocale(locale: Locale, page = ""): string {
	return `${LOCALE_PATHS[locale]}${page}`;
}
