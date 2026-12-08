import { useEffect } from "react";
import { SITE_NAME } from "../config.js";

// Aggiorna il titolo della scheda del browser. Senza titolo resta solo il nome del sito.
export function useDocumentTitle(titolo) {
  useEffect(() => {
    document.title = titolo ? `${titolo} · ${SITE_NAME}` : SITE_NAME;
  }, [titolo]);
}
