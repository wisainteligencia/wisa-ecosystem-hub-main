import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logoWisa from "@/assets/logo-wisa.png";
import { WHATSAPP_HOME } from "@/lib/site";

export const NAV_ITEMS = [
  { label: "Como atuamos", to: "/#como-atuamos" },
  { label: "Visão sistêmica", to: "/#visao-sistemica" },
  { label: "Metodologia", to: "/#metodologia" },
  { label: "Cases", to: "/cases-de-sucesso", id: "cases" },
  { label: "Soluções desenvolvidas", to: "/#desenvolvimento" },
  { label: "Sobre", to: "/#sobre" },
];

const SiteHeader = ({ active, whatsapp = WHATSAPP_HOME }: { active?: string; whatsapp?: string }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled ? "border-[#17233a]/10 bg-[#f7f3ec]/90 shadow-[0_10px_40px_rgba(23,35,58,.08)]" : "border-transparent bg-[#f7f3ec]/60"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 lg:px-8 ${scrolled ? "h-16" : "h-20"}`}>
        <Link to="/" className="flex items-center gap-3" aria-label="WiSa Inteligência para Negócios — início" onClick={() => setMenuOpen(false)}>
          <img src={logoWisa} alt="" className={`object-contain transition-all duration-300 ${scrolled ? "h-10 w-10" : "h-12 w-12"}`} />
          <div className="leading-tight">
            <span className="font-logo block text-[1.65rem] leading-none text-[#872d31]">WiSa</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17233a]/65">Inteligência para Negócios</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} className={`nav-link ${active && item.id === active ? "!text-[#872d31]" : ""}`}>
              {item.label}
            </Link>
          ))}
          <a className="button-primary !px-5 !py-3" href={whatsapp} target="_blank" rel="noreferrer">Falar com a WiSa</a>
        </nav>

        <button
          type="button"
          className="rounded-xl border border-[#17233a]/10 p-2.5 lg:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-[#17233a]/10 bg-[#f7f3ec] px-5 py-5 lg:hidden"
            aria-label="Navegação móvel"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <Link key={item.to} to={item.to} className="py-1 font-semibold" onClick={() => setMenuOpen(false)}>{item.label}</Link>
              ))}
              <a className="button-primary mt-2" href={whatsapp} target="_blank" rel="noreferrer">Falar com a WiSa</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;
