import { useCallback, useEffect, useState } from "react";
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

/**
 * Custom hook: scarica le Top Stories di una sezione.
 * Restituisce { articles, loading, error, reload }.
 */
export function useTopStories(section) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tentativo, setTentativo] = useState(0);

  const reload = useCallback(() => {
    try {
      sessionStorage.removeItem(`nyt-${section}`);
    } catch {
      /* ignora */
    }
    setTentativo((n) => n + 1);
  }, [section]);

  useEffect(() => {
    if (!API_KEY) {
      setArticles([]);
      setError({ code: "nokey" });
      setLoading(false);
      return undefined;
    }

    const inCache = leggiCache(section);
    if (inCache) {
      setArticles(inCache);
      setError(null);
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchTopStories(section, controller.signal)
      .then((risultati) => {
        scriviCache(section, risultati);
        setArticles(risultati);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return; // cambio pagina: nessun errore da mostrare
        setArticles([]);
        setError(descriviErrore(err));
        setLoading(false);
      });

    // Se si cambia sezione prima della risposta, la richiesta vecchia viene annullata.
    return () => controller.abort();
  }, [section, tentativo]);

  return { articles, loading, error, reload };
}
