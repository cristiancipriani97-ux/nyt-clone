import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="message">
      <h2>Pagina non trovata</h2>
      <p>L’indirizzo che hai aperto non esiste.</p>
      <Link to="/" className="button">
        Torna alla home
      </Link>
    </div>
  );
}
