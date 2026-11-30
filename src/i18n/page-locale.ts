import {
	applyLocale,
	localeFromPath,
	localeFromQuery,
	mountLocaleSwitches,
	pathOfLocale,
	pickInitialLocale,
	readSavedLocale,
	searchWithoutLang,
} from "./apply-locale";
import type { Locale } from "./strings";

/**
 * The language of a page in the browser. /vi/… and /zh-CN/… always show
 * their language (search engines index them as such); on the English address
 * a `?lang=` in the link, then the saved choice, then the browser decides.
 * The address then follows the language shown (without `lang`), and a
 * language switch swaps the page and tells `onChange`.
 */
export function startPageLocale(
	page: string,
	onChange: (locale: Locale) => void,
): Locale {
	const shipped = localeFromPath(location.pathname);
	const locale =
		shipped !== "en"
			? shipped
			: pickInitialLocale(
					localeFromQuery(location.search) ?? readSavedLocale(),
					navigator.languages,
				);
	if (locale !== shipped) applyLocale(document, locale);
	showLocaleInAddress(locale, page);

	mountLocaleSwitches(document, locale, (picked) => {
		showLocaleInAddress(picked, page);
		onChange(picked);
	});
	return locale;
}

function showLocaleInAddress(shown: Locale, page: string): void {
	const path = pathOfLocale(shown, page);
	const search = searchWithoutLang(location.search);
	if (location.pathname !== path || location.search !== search) {
		history.replaceState(null, "", `${path}${search}${location.hash}`);
	}
}
