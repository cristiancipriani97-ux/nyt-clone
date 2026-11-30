// Impostazioni condivise dall'app.

export const SITE_NAME = "The Daily Times";

// La chiave si legge da .env (vedi .env.example). Non scriverla mai direttamente nel codice.
export const API_KEY = import.meta.env.VITE_NYT_API_KEY;

// Sezioni supportate dall'API "Top Stories" del NYT.
export const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "world", label: "Mondo" },
  { id: "us", label: "USA" },
  { id: "politics", label: "Politica" },
  { id: "business", label: "Economia" },
  { id: "technology", label: "Tecnologia" },
  { id: "science", label: "Scienza" },
  { id: "health", label: "Salute" },
  { id: "arts", label: "Arte" },
  { id: "sports", label: "Sport" },
];

export function sectionLabel(id) {
  return SECTIONS.find((s) => s.id === id)?.label ?? id;
}
