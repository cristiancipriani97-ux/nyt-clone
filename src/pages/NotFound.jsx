import { Link } from "react-router-dom";
import { EmptyMessage } from "../components/StateMessages.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function NotFound() {
  useDocumentTitle("Pagina non trovata");

  return (
    <>
      <h1 className="visually-hidden">Pagina non trovata</h1>
      <EmptyMessage title="Pagina non trovata" text="L’indirizzo che hai aperto non esiste.">
        <Link to="/" className="button">
          Torna alla home
        </Link>
      </EmptyMessage>
    </>
  );
}
