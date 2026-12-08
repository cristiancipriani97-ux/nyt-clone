# The Daily Times – clone della home del New York Times

Progetto didattico: una replica della home del NYT che mostra le notizie reali prese dalle API "Top Stories" del New York Times.

**Tecnologie:** React 18, Vite, React Router (HashRouter), Axios, React Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`, custom hook) e Context API.

## Cosa include

- Home con la struttura di un giornale: notizia principale al centro, colonne laterali, griglia "Altre notizie".
- Navigazione per sezioni (Mondo, USA, Politica, Economia, Tecnologia, Scienza, Salute, Arte, Sport).
- Pagina di dettaglio dell'articolo, con link all'articolo completo sul sito del NYT.
- Design responsive (3 colonne, 2 colonne, 1 colonna) e tema chiaro/scuro.
- Schermate di caricamento e messaggi di errore (chiave mancante, limite richieste, rete).
- Cache di 10 minuti, per non superare il limite di richieste dell'API.

## Come avviarlo

1. **Ottieni la chiave API** (gratis): vai su <https://developer.nytimes.com/get-started>, crea un account, poi crea una app e abilita l'API **Top Stories**.
2. **Crea il file `.env`** copiando `.env.example`:
   ```bash
   cp .env.example .env
   ```
   e sostituisci `la_tua_chiave_qui` con la tua chiave.
3. **Installa e avvia:**
   ```bash
   npm install
   npm run dev
   ```
   Apri l'indirizzo che compare nel terminale (di solito <http://localhost:5173>).

## Struttura del progetto

```
src/
├── api/nyt.js              chiamata Axios all'API e pulizia dei dati
├── hooks/                  useTopStories (useReducer: caricamento, errori, cache), useDocumentTitle
├── context/ThemeContext.jsx tema chiaro/scuro (Context API)
├── components/             Masthead, SectionNav, ArticleCard, Footer, ...
├── pages/                  SectionPage (home e sezioni), ArticlePage, NotFound
├── utils/format.js         formattazione delle date
├── config.js               nome del sito, sezioni, chiave API
├── App.jsx                 percorsi (React Router)
└── styles.css              stile e responsive
```

## Pubblicarlo online

- **Netlify:** collega il repository GitHub, comando di build `npm run build`, cartella `dist`. Nelle impostazioni "Environment variables" aggiungi `VITE_NYT_API_KEY`.
- **GitHub Pages / Firebase:** esegui `npm run build` e pubblica la cartella `dist`. Il sito usa `HashRouter` e `base: "./"`, quindi funziona anche in una sottocartella.

> **Nota sulla chiave:** in un sito che gira solo nel browser la chiave è visibile a chi apre gli strumenti di sviluppo. Per un progetto didattico va bene; non usare mai chiavi a pagamento o con permessi di scrittura in questo modo. Non caricare mai il file `.env` su GitHub (è già nel `.gitignore`).

Notizie fornite da [The New York Times](https://developer.nytimes.com). Il progetto non è affiliato al New York Times.
