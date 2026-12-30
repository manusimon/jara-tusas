export const siteConfig = {
  name: "Jara-Tusas",
  description: "Carta de cócteles del Jara-Tusas, en Noia.",
  language: "es",
  indexablePaths: ["/", "/gl/"],
};

export function isIndexable(site?: URL): boolean {
  return Boolean(site && process.env.SITE_INDEXABLE === "true" && process.env.MENU_APPROVED === "true");
}
