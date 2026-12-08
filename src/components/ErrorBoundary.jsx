import { Component } from "react";
import { EmptyMessage } from "./StateMessages.jsx";

// Se un componente va in crash durante il disegno della pagina (per esempio per un campo
// inatteso arrivato dall'API), l'errore resta dentro questo riquadro: testata e menu restano visibili.
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Errore di rendering:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <EmptyMessage
          title="Qualcosa è andato storto"
          text="In questa pagina si è verificato un errore imprevisto. Puoi scegliere un’altra sezione dal menu oppure ricaricare la pagina."
          role="alert"
        >
          <button type="button" className="button" onClick={() => window.location.reload()}>
            Ricarica la pagina
          </button>
        </EmptyMessage>
      );
    }
    return this.props.children;
  }
}
