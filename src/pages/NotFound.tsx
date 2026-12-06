import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteChrome from "@/components/site/SiteChrome";

const links = [
  { label: "Como atuamos", to: "/#como-atuamos" },
  { label: "Cases de sucesso", to: "/cases-de-sucesso" },
  { label: "Metodologia", to: "/#metodologia" },
  { label: "Falar com a WiSa", to: "/#diagnostico" },
];

const NotFound = () => {
  useEffect(() => {
    document.title = "Página não encontrada | WiSa Inteligência para Negócios";
  }, []);

  return (
    <SiteChrome>
      <main className="relative flex min-h-[80vh] items-center overflow-clip px-5 pb-20 pt-36 lg:px-8">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]" aria-hidden="true" />
        <div className="animate-drift absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
        <div className="animate-drift-slow absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#872d31]/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <Compass className="animate-bob mx-auto h-12 w-12 text-[#872d31]" />
            <p className="mt-4 font-display text-[7rem] font-bold leading-none tracking-tighter text-[#17233a]/10 sm:text-[10rem]">404</p>
          </motion.div>
          <h1 className="-mt-6 font-display text-3xl font-bold tracking-[-0.035em] sm:text-5xl">Esta página não está no nosso mapa.</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#17233a]/70">O endereço pode ter mudado ou não existir. Escolha um caminho abaixo para continuar.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/" className="button-primary group">Voltar ao início <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {links.map((item) => (
              <Link key={item.to} to={item.to} className="rounded-full border border-[#17233a]/15 bg-white/60 px-4 py-2 text-sm font-semibold text-[#17233a]/70 transition-all hover:-translate-y-0.5 hover:border-[#872d31]/40 hover:text-[#872d31]">{item.label}</Link>
            ))}
          </div>
        </div>
      </main>
    </SiteChrome>
  );
};

export default NotFound;
