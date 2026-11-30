import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Masthead from "./Masthead.jsx";
import SectionNav from "./SectionNav.jsx";
import Footer from "./Footer.jsx";

// Quando si cambia pagina si torna in cima.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <div className="page">
      <ScrollToTop />
      <Masthead />
      <SectionNav />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
