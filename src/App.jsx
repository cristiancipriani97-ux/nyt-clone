import { Route, Routes, useParams } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import SectionPage from "./pages/SectionPage.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import NotFound from "./pages/NotFound.jsx";
import { SECTIONS } from "./config.js";

// Legge la sezione dall'indirizzo e controlla che esista.
function SectionRoute() {
  const { section } = useParams();
  if (!SECTIONS.some((s) => s.id === section)) return <NotFound />;
  return <SectionPage section={section} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<SectionPage section="home" />} />
        <Route path="section/:section" element={<SectionRoute />} />
        <Route path="article/:section/:id" element={<ArticlePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
