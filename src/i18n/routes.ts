/**
 * Route translations for different languages
 * Maps original route names to localized URLs
 * Example: "about" -> "ueber-uns" for German
 * English routes use original names (not included here)
 */
export const routes: Record<string, Record<string, string>> = {
    de: {
        about: "ueber-uns",
        blog: "blog",
        "dynamic-routing": "dynamische-routen",
        "blog-pagination": "blog-seiten",
        pages: "seiten",
        "subpage-1": "unterseite-1",
        "subpage-2": "unterseite-2",
    },
};
