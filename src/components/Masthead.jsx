import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import { SITE_NAME } from "../config.js";
import { formatDateLong } from "../utils/format.js";

export default function Masthead() {
  return (
    <header className="masthead">
      <div className="masthead__top">
        <p className="masthead__date">{formatDateLong()}</p>
        <ThemeToggle />
      </div>
      <Link to="/" className="masthead__brand" aria-label={`${SITE_NAME}, vai alla home`}>
        <span className="masthead__title">{SITE_NAME}</span>
      </Link>
      <p className="masthead__tagline">Tutte le notizie del giorno · progetto didattico</p>
    </header>
  );
}
