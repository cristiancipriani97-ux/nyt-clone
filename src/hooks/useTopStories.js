import { useCallback, useEffect, useReducer } from "react";
import axios from "axios";
import { fetchTopStories } from "../api/nyt.js";
import { API_KEY } from "../config.js";

// L'API del NYT ha un limite di richieste al minuto: salvo le risposte per 10 minuti.
const TTL_MS = 10 * 60 * 1000;

function leggiCache(section) {
  try {
    const grezzo = sessionStorage.getItem(`nyt-${section}`);
    if (!grezzo) return null;
    const { t, data } = JSON.parse(grezzo);
    return Date.now() - t < TTL_MS ? data : null;
  } catch {
    return null;
  }
}

function scriviCache(section, data) {
  try {
    sessionStorage.setItem(`nyt-${section}`, JSON.stringify({ t: Date.now(), data }));
  } catch {
    /* storage non disponibile: nessun problema, si rifà la richiesta */
  }
}

function descriviErrore(err) {
  const stato = err.response?.status;
  if (stato === 401 || stato === 403) return { code: "auth" };
  if (stato === 429) return { code: "limit" };
  return { code: "network" };
}

// Un solo stato con un solo "status": le combinazioni impossibili
// (per esempio "sta caricando" ed "errore" insieme) non possono esistere.
const statoIniziale = { status: "loading", articles: [], error: null, tentativo: 0 };

function reducer(stato, azione) {
  switch (azione.type) {
    case "start":
      return { ...stato, status: "loading", error: null };
    case "success":
      return { ...stato, status: "success", articles: azione.articles, error: null };
    case "failure":
      return { ...stato, status: "error", articles: [], error: azione.error };
    case "retry":
      // cambiando "tentativo" l'effetto riparte e rifà la richiesta
      return { ...stato, status: "loading", error: null, tentativo: stato.tentativo + 1 };
    default:
      return stato;
  }
}

/**
 * Custom hook: scarica le Top Stories di una sezione.
 * Restituisce { articles, loading, error, reload }.
 */
export function useTopStories(section) {
  const [stato, dispatch] = useReducer(reducer, statoIniziale);

  const reload = useCallback(() => {
    try {
      sessionStorage.removeItem(`nyt-${section}`);
    } catch {
      /* ignora */
    }
    dispatch({ type: "retry" });
  }, [section]);

  useEffect(() => {
    if (!API_KEY) {
      dispatch({ type: "failure", error: { code: "nokey" } });
      return undefined;
    }

    const inCache = leggiCache(section);
    if (inCache) {
      dispatch({ type: "success", articles: inCache });
      return undefined;
    }

    const controller = new AbortController();
    dispatch({ type: "start" });

    fetchTopStories(section, controller.signal)
      .then((risultati) => {
        scriviCache(section, risultati);
        dispatch({ type: "success", articles: risultati });
      })
      .catch((err) => {
        if (axios.isCancel(err)) return; // cambio pagina: nessun errore da mostrare
        dispatch({ type: "failure", error: descriviErrore(err) });
      });

    // Se si cambia sezione prima della risposta, la richiesta vecchia viene annullata.
    return () => controller.abort();
  }, [section, stato.tentativo]);

  return {
    articles: stato.articles,
    loading: stato.status === "loading",
    error: stato.error,
    reload,
  };
}
