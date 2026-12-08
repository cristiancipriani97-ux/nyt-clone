import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Masthead from "./Masthead.jsx";
import SectionNav from "./SectionNav.jsx";
import Footer from "./Footer.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";

// Quando si cambia pagina si torna in cima e il focus passa al titolo (h1),
// così chi usa uno screen reader si accorge che la pagina è cambiata.
function ScrollToTop() {
  const { pathname } = useLocation();
  const primaVolta = useRef(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Al primo caricamento non si sposta il focus: lo si fa solo cambiando pagina.
    if (primaVolta.current) {
      primaVolta.current = false;
      return;
    }
    // Se il titolo non c'è ancora (pagina in caricamento) il focus va su <main>.
    const bersaglio = document.querySelector("main h1") ?? document.querySelector("main");
    if (bersaglio) {
      bersaglio.setAttribute("tabindex", "-1");
      bersaglio.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="page">
      <ScrollToTop />
      <Masthead />
      <SectionNav />
      <main className="main">
        {/* key={pathname}: cambiando pagina l'Error Boundary si "azzera" */}
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
