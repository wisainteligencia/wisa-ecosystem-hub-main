import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ScrollToHash from "./components/fx/ScrollToHash";
import Atuacao from "./pages/Atuacao";
import Cases from "./pages/Cases";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <MemoryRouter>
    <ScrollToHash />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/atuacao/:slug" element={<Atuacao />} />
      <Route path="/cases-de-sucesso" element={<Cases />} />
      <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </MemoryRouter>,
);
