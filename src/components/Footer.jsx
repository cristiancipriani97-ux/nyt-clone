import { SITE_NAME } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        {SITE_NAME} è un progetto didattico, non affiliato al New York Times. Notizie fornite dalle API di{" "}
        <a href="https://developer.nytimes.com" target="_blank" rel="noopener noreferrer">
          The New York Times
        </a>
        .
      </p>
    </footer>
  );
}
