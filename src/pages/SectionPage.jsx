import { useTopStories } from "../hooks/useTopStories.js";
import ArticleCard from "../components/ArticleCard.jsx";
import { EmptyMessage, ErrorMessage, Loader } from "../components/StateMessages.jsx";
import { sectionLabel } from "../config.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

// Pagina di una sezione. Con section="home" è la prima pagina del sito.
export default function SectionPage({ section }) {
  const { articles, loading, error, reload } = useTopStories(section);
  useDocumentTitle(section === "home" ? "" : sectionLabel(section));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} onRetry={reload} />;
  if (articles.length === 0) {
    return (
      <EmptyMessage
        title="Nessuna notizia"
        text="Per questa sezione non ci sono articoli al momento."
      />
    );
  }

  // La notizia principale è la prima che ha un'immagine.
  const lead = articles.find((a) => a.image) ?? articles[0];
  const altri = articles.filter((a) => a !== lead);

  const sinistra = altri.slice(0, 4); // solo testo
  const destra = altri.slice(4, 7); // con immagine
  const resto = altri.slice(7); // griglia in fondo

  return (
    <>
      {section === "home" ? (
        <h1 className="visually-hidden">Prima pagina</h1>
      ) : (
        <h1 className="section-title">{sectionLabel(section)}</h1>
      )}

      <section className="front" aria-label="Notizie principali">
        <div className="front__left">
          {sinistra.map((a) => (
            <ArticleCard key={a.id} article={a} sectionId={section} variant="compact" />
          ))}
        </div>

        <div className="front__lead">
          <ArticleCard article={lead} sectionId={section} variant="lead" />
        </div>

        <div className="front__right">
          {destra.map((a) => (
            <ArticleCard key={a.id} article={a} sectionId={section} variant="standard" />
          ))}
        </div>
      </section>

      {resto.length > 0 && (
        <section className="more" aria-label="Altre notizie">
          <h2 className="more__title">Altre notizie</h2>
          <div className="more__grid">
            {resto.map((a) => (
              <ArticleCard key={a.id} article={a} sectionId={section} variant="standard" />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
