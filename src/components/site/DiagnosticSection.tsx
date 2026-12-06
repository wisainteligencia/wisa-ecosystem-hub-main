import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Check, FileText, MessageCircle } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import { CALENDAR_URL, CONTACT_EMAIL, WHATSAPP_HOME } from "@/lib/site";

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.5 },
};

const DiagnosticSection = ({ whatsapp = WHATSAPP_HOME }: { whatsapp?: string }) => {
  const openedAt = useRef(Date.now());
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const handleDiagnosticSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formStatus === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setFormStatus("sending");
    try {
      const response = await fetch("/api/enviar-diagnostico.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: data.get("nome") ?? "",
          empresa: data.get("empresa") ?? "",
          whatsapp: data.get("whatsapp") ?? "",
          email: data.get("email") ?? "",
          desafio: data.get("desafio") ?? "",
          website: data.get("website") ?? "",
          t: openedAt.current,
        }),
      });
      const result = await response.json().catch(() => ({ ok: false }));
      if (response.ok && result.ok) {
        form.reset();
        setFormStatus("ok");
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <section id="diagnostico" className="relative overflow-clip bg-[#0b1429] px-5 py-24 text-white lg:px-8 lg:py-32">
      <div className="dot-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_70%)]" aria-hidden="true" />
      <div className="animate-drift absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#872d31]/25 blur-3xl" aria-hidden="true" />
      <div className="animate-drift-slow absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#08649b]/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <motion.div {...reveal} className="pt-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f3c340]">Diagnóstico gratuito</p>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">Conte o que está travando. A gente começa pela causa.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">Escolha o caminho que for mais confortável: preencher o formulário ao lado, falar direto pelo WhatsApp ou reservar um horário na agenda.</p>
          <ul className="mt-8 grid max-w-xl gap-3">
            <li>
              <a href="#formulario-diagnostico" className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 transition-all hover:-translate-y-0.5 hover:border-[#f3c340]/60 hover:bg-white/10">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f3c340] text-[#17233a]"><FileText className="h-5 w-5" /></span>
                <span className="flex-1"><strong className="block">Formulário</strong><span className="text-sm text-white/60">Conte o cenário e receba o retorno da equipe.</span></span>
                <ArrowRight className="h-4 w-4 text-[#f3c340] transition-transform group-hover:translate-x-1.5" />
              </a>
            </li>
            <li>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 transition-all hover:-translate-y-0.5 hover:border-[#f3c340]/60 hover:bg-white/10">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#872d31] text-white"><MessageCircle className="h-5 w-5" /></span>
                <span className="flex-1"><strong className="block">WhatsApp direto</strong><span className="text-sm text-white/60">Converse agora com a WiSa.</span></span>
                <ArrowRight className="h-4 w-4 text-[#f3c340] transition-transform group-hover:translate-x-1.5" />
              </a>
            </li>
            <li>
              <a href={CALENDAR_URL} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 transition-all hover:-translate-y-0.5 hover:border-[#f3c340]/60 hover:bg-white/10">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#08649b] text-white"><CalendarDays className="h-5 w-5" /></span>
                <span className="flex-1"><strong className="block">Agendar um horário</strong><span className="text-sm text-white/60">Escolha o melhor dia na agenda.</span></span>
                <ArrowRight className="h-4 w-4 text-[#f3c340] transition-transform group-hover:translate-x-1.5" />
              </a>
            </li>
          </ul>
        </motion.div>
        <motion.form {...reveal} id="formulario-diagnostico" onSubmit={handleDiagnosticSubmit} className="gradient-border scroll-mt-24 rounded-[2rem] border border-white/15 bg-white/5 p-6 shadow-[0_25px_80px_rgba(0,0,0,.25)] backdrop-blur sm:p-9">
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label>Não preencha este campo<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-white/75">Nome<input required name="nome" className="field mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#f3c340]" placeholder="Seu nome" /></label>
            <label className="text-sm font-semibold text-white/75">Empresa<input name="empresa" className="field mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#f3c340]" placeholder="Nome da empresa" /></label>
            <label className="text-sm font-semibold text-white/75">WhatsApp<input required name="whatsapp" className="field mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#f3c340]" placeholder="(00) 00000-0000" /></label>
            <label className="text-sm font-semibold text-white/75">E-mail<input required type="email" name="email" className="field mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#f3c340]" placeholder="voce@empresa.com" /></label>
          </div>
          <label className="mt-5 block text-sm font-semibold text-white/75">O que está travando hoje?<textarea required name="desafio" rows={5} className="field mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#f3c340]" placeholder="Conte brevemente o desafio da sua empresa." /></label>
          <button type="submit" disabled={formStatus === "sending"} className="group relative mt-6 inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#f3c340] px-7 py-4 font-bold text-[#17233a] transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70">
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 opacity-0 group-hover:animate-[shine_.9s_ease-out]" aria-hidden="true" />
            {formStatus === "sending" ? "Enviando..." : "Enviar diagnóstico"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <div aria-live="polite" role="status" className="mt-4">
            {formStatus === "ok" && (
              <p className="flex items-start gap-3 rounded-xl border border-[#f3c340]/40 bg-[#f3c340]/10 p-4 text-sm leading-relaxed text-white/90">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f3c340] text-[#17233a]"><Check className="h-3.5 w-3.5" /></span>
                Recebemos o seu pedido de diagnóstico. A equipe da WiSa retorna pelo WhatsApp ou pelo e-mail informado.
              </p>
            )}
            {formStatus === "error" && (
              <p className="rounded-xl border border-red-300/40 bg-red-400/10 p-4 text-sm leading-relaxed text-white/90">
                Não conseguimos enviar agora. Confira os campos e tente de novo, ou fale direto conosco pelo{" "}
                <a className="font-bold text-[#f3c340] underline" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>{" "}
                ou em <a className="font-bold text-[#f3c340] underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default DiagnosticSection;
