import { Link } from "react-router-dom";
import logoWisa from "@/assets/logo-wisa.png";
import { CONTACT_EMAIL, CONTACT_PHONE_HREF, CONTACT_PHONE_LABEL } from "@/lib/site";

const SiteFooter = () => (
  <footer className="relative overflow-clip border-t border-[#17233a]/10 bg-[#f0ebe1] px-5 py-12 lg:px-8">
    <div className="dot-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-9 md:grid-cols-[1.2fr_.8fr_.8fr]">
      <div>
        <div className="flex items-center gap-3">
          <img src={logoWisa} alt="" className="h-12 w-12 object-contain" />
          <div>
            <p className="font-logo text-[1.8rem] leading-none text-[#872d31]">WiSa</p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17233a]/60">Inteligência para Negócios</p>
          </div>
        </div>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-[#17233a]/60">Arquitetura de soluções empresariais para vender melhor, operar melhor e crescer com mais previsibilidade.</p>
      </div>
      <div>
        <p className="font-bold">Navegação</p>
        <div className="mt-4 flex flex-col gap-3 text-sm text-[#17233a]/65">
          <Link className="transition-colors hover:text-[#872d31]" to="/#como-atuamos">Como atuamos</Link>
          <Link className="transition-colors hover:text-[#872d31]" to="/#metodologia">Metodologia</Link>
          <Link className="transition-colors hover:text-[#872d31]" to="/cases-de-sucesso">Cases de sucesso</Link>
          <Link className="transition-colors hover:text-[#872d31]" to="/#desenvolvimento">Soluções desenvolvidas</Link>
        </div>
      </div>
      <div>
        <p className="font-bold">Contato</p>
        <div className="mt-4 flex flex-col gap-3 text-sm text-[#17233a]/65">
          <a className="transition-colors hover:text-[#872d31]" href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_LABEL}</a>
          <a className="transition-colors hover:text-[#872d31]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </div>
    <div className="relative mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-[#17233a]/10 pt-6 text-xs text-[#17233a]/50 sm:flex-row sm:justify-between">
      <p>© 2026 WiSa Inteligência para Negócios.</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
        <Link to="/politica-de-privacidade" className="hover:text-[#872d31]">Política de Privacidade</Link>
        <p>Santa Cruz de Minas — MG</p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
