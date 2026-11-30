import axios from "axios";
import { API_KEY } from "../config.js";

// Client Axios con l'indirizzo base dell'API Top Stories.
const client = axios.create({
  baseURL: "https://api.nytimes.com/svc/topstories/v2",
  timeout: 15000,
});

// Tra le immagini di un articolo sceglie la più larga.
function sceglieImmagine(multimedia) {
  if (!Array.isArray(multimedia) || multimedia.length === 0) return null;
  const migliore = multimedia.reduce((a, b) => ((b.width ?? 0) > (a.width ?? 0) ? b : a));
  if (!migliore.url) return null;
  return {
    url: migliore.url,
    caption: migliore.caption || "",
    credit: migliore.copyright || "",
  };
}

// Trasforma la risposta grezza in un oggetto semplice da usare nei componenti.
function normalizza(risultato) {
  return {
    // "nyt://article/<uuid>" -> "<uuid>": serve come id nell'indirizzo della pagina articolo
    id: String(risultato.uri ?? risultato.url).split("/").pop(),
    title: risultato.title,
    abstract: risultato.abstract,
    url: risultato.url,
    byline: risultato.byline,
    section: risultato.section,
    subsection: risultato.subsection,
    publishedDate: risultato.published_date,
    image: sceglieImmagine(risultato.multimedia),
  };
}

export async function fetchTopStories(section, signal) {
  const { data } = await client.get(`/${section}.json`, {
    params: { "api-key": API_KEY },
    signal,
  });
  return (data.results ?? []).filter((r) => r.title && r.url).map(normalizza);
}
