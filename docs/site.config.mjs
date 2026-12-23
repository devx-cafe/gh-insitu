// Steering config for remote-astro-theme: builds docs/content with the theme below.
export default {
  theme: "mindovermachine-dev/mom-doc-theme@main",
  // Raw Astro config, merged over the theme's astro.config.mjs.
  astro: {
    server: { host: true },
  },
  title: "gh-insitu",
  // null (not undefined) so the theme's default "/da/" redirect is overridden.
  rootRedirect: null,
  defaultLocale: "root",
  locales: {
    root: { label: "English", lang: "en" },
  },
  social: [
    {
      icon: "github",
      label: "GitHub",
      href: "https://github.com/devx-cafe/gh-insitu",
    },
  ],
  // Keep documentation sections one folder deep for the sidebar.
  sidebar: [
    {
      label: "Getting Started",
      items: [{ autogenerate: { directory: "concept" } }],
    },
    {
      label: "Commands",
      items: [{ autogenerate: { directory: "commands" } }],
    },
  ],
};
