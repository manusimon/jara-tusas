import data from "../data/cocktails.json";

export type Language = "es" | "gl";

type Cocktail = {
  name: string;
  nameGl?: string;
  price: number;
  ingredientsEs: string;
  ingredientsGl: string;
  allergensEs?: string;
  allergensGl?: string;
  available: boolean;
};

type Category = {
  titleEs: string;
  titleGl: string;
  cocktails: Cocktail[];
};

const categories: Category[] = data.categories;

for (const category of categories) {
  if (!category.titleEs.trim() || !category.titleGl.trim()) {
    throw new Error("Cada categoría debe tener título en castellano y gallego.");
  }
  for (const drink of category.cocktails) {
    if (!drink.name.trim() || !drink.ingredientsEs.trim() || !drink.ingredientsGl.trim() ||
        !Number.isFinite(drink.price) || drink.price < 0 ||
        typeof drink.available !== "boolean") {
      throw new Error("Cóctel incompleto: " + drink.name);
    }
    if (Boolean(drink.allergensEs?.trim()) !== Boolean(drink.allergensGl?.trim())) {
      throw new Error("Los alérgenos deben estar traducidos en ambos idiomas: " + drink.name);
    }
  }
}

export const menuApproved = process.env.MENU_APPROVED === "true";
export function getMenu(lang: Language) {
  return categories.map((category, index) => ({
    id: "carta-" + (index + 1),
    title: (lang === "gl" ? category.titleGl : category.titleEs).normalize("NFC"),
    drinks: category.cocktails.filter(drink => drink.available).map(drink => ({
      name: lang === "gl" ? drink.nameGl?.trim() || drink.name : drink.name,
      price: new Intl.NumberFormat(lang === "gl" ? "gl-ES" : "es-ES", {
        style: "currency", currency: "EUR"
      }).format(drink.price),
      ingredients: lang === "gl" ? drink.ingredientsGl : drink.ingredientsEs,
      allergens: lang === "gl" ? drink.allergensGl : drink.allergensEs,
    })),
  })).filter(category => category.drinks.length > 0);
}
