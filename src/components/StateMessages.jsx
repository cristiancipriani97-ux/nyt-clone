// Schermate di caricamento, errore e "vuoto".

export function Loader() {
  return (
    <div className="skeleton-front" role="status" aria-busy="true" aria-label="Caricamento delle notizie">
      <div className="skeleton-col">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton skeleton--text" />
        ))}
      </div>
      <div className="skeleton-col">
        <div className="skeleton skeleton--image" />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--text" />
      </div>
      <div className="skeleton-col">
        {[0, 1].map((i) => (
          <div key={i} className="skeleton skeleton--image-small" />
        ))}
      </div>
    </div>
  );
}

// Riquadro con titolo, testo e (se serve) un pulsante o un link passato come children.
// Lo usano tutti i messaggi: nessuna notizia, articolo non trovato, errori, pagina inesistente.
export function EmptyMessage({ title, text, children, role }) {
  return (
    <div className="message" role={role}>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
}

const MESSAGGI = {
  nokey: {
    titolo: "Manca la chiave API",
    testo:
      "Crea un file .env nella cartella del progetto, scrivi VITE_NYT_API_KEY=la_tua_chiave e riavvia il server (npm run dev). Puoi ottenere la chiave gratis su developer.nytimes.com.",
    riprova: false,
  },
  auth: {
    titolo: "Chiave API non valida",
    testo:
      "Il NYT ha rifiutato la chiave. Controlla di averla copiata bene e che sull’account sia attiva l’API “Top Stories”.",
    riprova: false,
  },
  limit: {
    titolo: "Troppe richieste",
    testo: "L’API del NYT permette poche richieste al minuto. Aspetta un attimo e riprova.",
    riprova: true,
  },
  network: {
    titolo: "Impossibile caricare le notizie",
    testo: "Controlla la connessione a internet e riprova.",
    riprova: true,
  },
};

export function ErrorMessage({ error, onRetry }) {
  const m = MESSAGGI[error?.code] ?? MESSAGGI.network;
  return (
    <EmptyMessage title={m.titolo} text={m.testo} role="alert">
      {m.riprova && onRetry && (
        <button type="button" className="button" onClick={onRetry}>
          Riprova
        </button>
      )}
    </EmptyMessage>
  );
}
