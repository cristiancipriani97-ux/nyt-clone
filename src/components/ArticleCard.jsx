import { Link } from "react-router-dom";
import { formatDate } from "../utils/format.js";

/**
 * Scheda di un articolo. Tre varianti:
 *  - "lead": notizia principale, grande, con immagine
 *  - "standard": titolo + immagine + sommario
 *  - "compact": solo testo (colonna di sinistra)
 */
export default function ArticleCard({ article, sectionId, variant = "standard" }) {
  const to = `/article/${sectionId}/${article.id}`;
  const mostraImmagine = variant !== "compact" && article.image;
  const Titolo = variant === "lead" ? "h2" : "h3";

  return (
    <article className={`card card--${variant}`}>
      {mostraImmagine && (
        <Link to={to} state={{ article }} className="card__media" tabIndex={-1} aria-hidden="true">
          <img
            src={article.image.url}
            alt=""
            loading={variant === "lead" ? "eager" : "lazy"}
          />
        </Link>
      )}
      <p className="card__kicker">{article.subsection || article.section}</p>
      <Titolo className="card__title">
        <Link to={to} state={{ article }}>
          {article.title}
        </Link>
      </Titolo>
      {article.abstract && <p className="card__abstract">{article.abstract}</p>}
      <p className="card__meta">
        {article.byline && <span>{article.byline}</span>}
        <time dateTime={article.publishedDate}>{formatDate(article.publishedDate)}</time>
      </p>
    </article>
  );
}
