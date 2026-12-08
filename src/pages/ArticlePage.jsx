import { Link, useLocation, useParams } from "react-router-dom";
import { useTopStories } from "../hooks/useTopStories.js";
import ArticleCard from "../components/ArticleCard.jsx";
import { EmptyMessage, ErrorMessage, Loader } from "../components/StateMessages.jsx";
import { sectionLabel } from "../config.js";
import { formatDate } from "../utils/format.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

// Dettaglio di un articolo. L'API fornisce titolo e sommario: il testo completo sta sul sito del NYT.
export default function ArticlePage() {
  const { section, id } = useParams();
  const { articles, loading, error, reload } = useTopStories(section);

  // Se si arriva cliccando una scheda, l'articolo viaggia nello "state" del router
  // e si mostra subito. Aprendo il link diretto lo stato non c'è: si cerca nella lista.
  const { state } = useLocation();
  const daState = state?.article?.id === id ? state.article : null;
  const articolo = daState ?? articles.find((a) => a.id === id);

  useDocumentTitle(articolo?.title);

  if (!articolo) {
    if (loading) return <Loader />;
    if (error) return <ErrorMessage error={error} onRetry={reload} />;
    return (
      <EmptyMessage
        title="Articolo non più disponibile"
        text="Le notizie in primo piano cambiano spesso: questo articolo non è più nella lista."
      >
        <Link to="/" className="button">
          Torna alla home
        </Link>
      </EmptyMessage>
    );
  }

  const correlati = articles.filter((a) => a.id !== id).slice(0, 3);
  const tornaA = section === "home" ? "/" : `/section/${section}`;

  return (
    <article className="detail">
      <Link to={tornaA} className="back-link">
        ← {sectionLabel(section)}
      </Link>

      <p className="card__kicker">{articolo.subsection || articolo.section}</p>
      <h1 className="detail__title">{articolo.title}</h1>
      <p className="detail__abstract">{articolo.abstract}</p>
      <p className="card__meta">
        {articolo.byline && <span>{articolo.byline}</span>}
        <time dateTime={articolo.publishedDate}>{formatDate(articolo.publishedDate)}</time>
      </p>

      {articolo.image && (
        <figure className="detail__figure">
          <img src={articolo.image.url} alt={articolo.image.caption || articolo.title} />
          {(articolo.image.caption || articolo.image.credit) && (
            <figcaption>
              {articolo.image.caption} <span>{articolo.image.credit}</span>
            </figcaption>
          )}
        </figure>
      )}

      <a className="button" href={articolo.url} target="_blank" rel="noopener noreferrer">
        Leggi l’articolo completo sul NYT ↗
      </a>

      {correlati.length > 0 && (
        <section className="more" aria-label="Altre notizie della sezione">
          <h2 className="more__title">Altre notizie da {sectionLabel(section)}</h2>
          <div className="more__grid">
            {correlati.map((a) => (
              <ArticleCard key={a.id} article={a} sectionId={section} variant="standard" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
