import { fileURLToPath } from "node:url";
import { type Plugin, defineConfig } from "vite";
import { SUPPORT_PAGE, pathOfLocale } from "./src/i18n/apply-locale";
import { PRERENDERED_LOCALES, localePage } from "./src/i18n/locale-page";

/** Every page of the site: its built HTML and its address under each language ("" is home). */
const PAGES = [
	{ html: "index.html", page: "" },
	{ html: `${SUPPORT_PAGE}/index.html`, page: SUPPORT_PAGE },
] as const;

/**
 * Writes each page once more per language from its built HTML: /vi/index.html,
 * /zh-CN/index.html, /vi/ung-ho/index.html, /zh-CN/ung-ho/index.html.
 */
function localePagesPlugin(): Plugin {
	return {
		name: "home-locale-pages",
		apply: "build",
		enforce: "post",
		generateBundle(_options, bundle) {
			for (const { html, page } of PAGES) {
				const built = bundle[html];
				if (built?.type !== "asset" || typeof built.source !== "string") {
					throw new Error(`no ${html} in the bundle`);
				}
				for (const locale of PRERENDERED_LOCALES) {
					const path = pathOfLocale(locale, page).slice(1);
					this.emitFile({
						type: "asset",
						fileName: `${path}${page ? "/" : ""}index.html`,
						source: localePage(built.source, locale, page),
					});
				}
			}
		},
	};
}

export default defineConfig({
	plugins: [localePagesPlugin()],
	build: {
		target: "es2022",
		// three.js lands in its own lazy chunk; the first paint only needs the page.
		chunkSizeWarningLimit: 700,
		rollupOptions: {
			input: Object.fromEntries(
				PAGES.map(({ html, page }) => [
					page || "home",
					fileURLToPath(new URL(html, import.meta.url)),
				]),
			),
		},
	},
});
