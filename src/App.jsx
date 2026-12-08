import { lazy, Suspense } from "react";
import { Route, Routes, useParams } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { Loader } from "./components/StateMessages.jsx";
import SectionPage from "./pages/SectionPage.jsx";
import { SECTIONS } from "./config.js";

// Caricamento "pigro": il codice di queste pagine si scarica solo quando servono.
const ArticlePage = lazy(() => import("./pages/ArticlePage.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

// Il Suspense sta intorno alla sola pagina, così testata e menu restano visibili mentre si carica.
function Lazy({ children }) {
  return <Suspense fallback={<Loader />}>{children}</Suspense>;
}

// Legge la sezione dall'indirizzo e controlla che esista.
function SectionRoute() {
  const { section } = useParams();
  if (!SECTIONS.some((s) => s.id === section)) {
    return (
      <Lazy>
        <NotFound />
      </Lazy>
    );
  }
  return <SectionPage section={section} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<SectionPage section="home" />} />
        <Route path="section/:section" element={<SectionRoute />} />
        <Route
          path="article/:section/:id"
          element={
            <Lazy>
              <ArticlePage />
            </Lazy>
          }
        />
        <Route
          path="*"
          element={
            <Lazy>
              <NotFound />
            </Lazy>
          }
        />
      </Route>
    </Routes>
  );
}
