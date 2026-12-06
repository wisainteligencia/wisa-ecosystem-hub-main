import { MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Layers3,
  Menu,
  MessageCircle,
  Route,
  Search,
  Sparkles,
  Target,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import logoWisa from "@/assets/logo-wisa.png";
import fundadorWilliam from "@/assets/fundador-william.png";
import casesImage from "@/assets/og-cases.png";
import IcebergDepth from "@/components/fx/IcebergDepth";
import Marquee from "@/components/fx/Marquee";
import MethodTimeline from "@/components/fx/MethodTimeline";
import OrbitHero from "@/components/fx/OrbitHero";
import SpotlightCard from "@/components/fx/SpotlightCard";
import SplitWords from "@/components/fx/SplitWords";
import DiagnosticSection from "@/components/site/DiagnosticSection";
import SiteChrome from "@/components/site/SiteChrome";
import { CALENDAR_URL, WHATSAPP_HOME } from "@/lib/site";
import { Link } from "react-router-dom";

const WHATSAPP_URL = WHATSAPP_HOME;

const capabilities = [
  {
    icon: Layers3,
    href: "/atuacao/estrutura-e-operacao",
    eyebrow: "Estrutura",
    title: "Gestão e operação conectadas",
    text: "Organizamos processos, responsabilidades, indicadores e rotinas para a empresa funcionar com mais clareza e menos dependência do improviso.",
  },
  {
    icon: Route,
    href: "/atuacao/jornada-comercial",
    eyebrow: "Jornada comercial",
    title: "Da primeira conversa ao pós-venda",
    text: "Estruturamos atendimento, vendas, CRM, relacionamento e experiência do cliente como partes de uma única jornada.",
  },
  {
    icon: Workflow,
    href: "/atuacao/tecnologia-e-sistemas",
    eyebrow: "Tecnologia",
    title: "Sistemas a serviço do negócio",
    text: "Selecionamos e integramos sistemas, automações e inteligência artificial conforme a necessidade real da operação.",
  },
  {
    icon: Users,
    href: "/atuacao/desenvolvimento-de-pessoas",
    eyebrow: "Pessoas",
    title: "Capacidade para sustentar a mudança",
    text: "Transformamos método em prática com implantação assistida, capacitação e acompanhamento da equipe.",
  },
];

const method = [
  {
    number: "01",
    title: "Diagnóstico",
    text: "Compreendemos o contexto, a demanda, os sintomas, os impactos e as causas possíveis.",
    icon: Search,
  },
  {
    number: "02",
    title: "Projeto",
    text: "Definimos prioridades, solução, escopo, responsabilidades, investimento e indicadores.",
    icon: Target,
  },
  {
    number: "03",
    title: "Implantação",
    text: "Executamos ou coordenamos as intervenções e validamos as entregas.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Treinamento",
    text: "Capacitamos as pessoas para executar, utilizar e sustentar as soluções.",
    icon: Users,
  },
  {
    number: "05",
    title: "Acompanhamento",
    text: "Verificamos a aderência, medimos resultados e corrigimos desvios.",
    icon: Workflow,
  },
  {
    number: "06",
    title: "Evolução",
    text: "Reavaliamos resultados, melhoramos soluções e desenvolvemos novas capacidades.",
    icon: BarChart3,
  },
];

const outcomes = [
  "Prioridades visíveis e decisões mais seguras",
  "Processos claros e responsabilidades definidas",
  "Jornada comercial acompanhada de ponta a ponta",
  "Tecnologia adequada à realidade da operação",
  "Equipe orientada para executar e evoluir",
];

const marqueeItems = [
  "Estrutura antes da ferramenta",
  "Estratégia antes da pressa",
  "Gestão e operação",
  "Jornada comercial",
  "Tecnologia",
  "Pessoas",
  "Do diagnóstico à evolução",
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55 },
};

const Index = () => {
  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutProgress } = useScroll({ target: aboutRef, offset: ["start end", "end start"] });
  const photoY = useTransform(aboutProgress, [0, 1], [40, -40]);

  useEffect(() => {
    document.title = "WiSa Inteligência para Negócios";
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = "A WiSa conecta gestão, processos, jornada comercial, tecnologia e pessoas para estruturar empresas a partir de suas necessidades reais.";
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = "https://hubwisa.com.br/";
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SiteChrome>
        <main>
          <section id="inicio" className="relative overflow-clip px-5 pb-24 pt-36 lg:px-8 lg:pb-32 lg:pt-44">
            <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" aria-hidden="true" />
            <div className="animate-drift absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
            <div className="animate-drift-slow absolute -left-48 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#08649b]/10 blur-3xl" aria-hidden="true" />
            <div className="animate-drift absolute left-1/3 top-10 h-60 w-60 rounded-full bg-[#872d31]/10 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.12fr_.88fr]">
              <div>
                <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">
                  Estrutura antes da ferramenta. Estratégia antes da pressa.
                </motion.span>
                <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-[#17233a] sm:text-5xl lg:text-6xl xl:text-[4.1rem]">
                  <SplitWords text="Vender melhor, operar melhor e crescer com mais previsibilidade" delay={0.15} />
                  <span className="block text-[#872d31]">
                    <SplitWords text="começa pelo que sustenta o negócio." delay={0.75} />
                  </span>
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="mt-7 max-w-2xl text-lg leading-relaxed text-[#17233a]/70 lg:text-xl"
                >
                  A WiSa é uma parceira estratégica e tecnológica que compreende a realidade de cada empresa e desenvolve soluções adequadas à sua necessidade.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  className="mt-9 flex flex-col gap-3 sm:flex-row"
                >
                  <a className="button-primary group relative overflow-hidden" href={CALENDAR_URL} target="_blank" rel="noreferrer">
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 opacity-0 group-hover:animate-[shine_.9s_ease-out]" aria-hidden="true" />
                    Agendar diagnóstico gratuito <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a className="button-secondary" href="#como-atuamos">
                    Entender como atuamos <ChevronDown className="h-4 w-4" />
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <OrbitHero />
              </motion.div>
            </div>
          </section>

          <Marquee items={marqueeItems} />

          <section id="visao-sistemica" className="relative overflow-clip bg-[#0b1429] px-5 py-24 text-white lg:px-8 lg:py-32">
            <div className="dot-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_75%)]" aria-hidden="true" />
            <div className="animate-drift absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#08649b]/25 blur-3xl" aria-hidden="true" />
            <div className="animate-drift-slow absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#872d31]/20 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.62fr_1.38fr] lg:items-center">
              <motion.div {...reveal}>
                <span className="eyebrow !text-[#f3c340]">Visão sistêmica WiSa</span>
                <h2 className="mt-5 max-w-xl font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">O resultado visível é só a ponta.</h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                  Quanto mais fundo, mais estrutural pode ser a causa. O diagnóstico separa sintoma, hipótese e evidência antes de propor qualquer solução.
                </p>
              </motion.div>
              <motion.div {...reveal} className="relative mx-auto w-full max-w-4xl">
                <IcebergDepth />
              </motion.div>
            </div>
          </section>

          <section className="relative overflow-clip bg-[#17233a] px-5 py-8 text-white lg:px-8">
            <div className="gradient-pan absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e4ad1a] to-transparent" aria-hidden="true" />
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <p className="font-display text-xl font-semibold md:text-2xl">Quando cada área trabalha sozinha, o resultado se perde no caminho.</p>
              <p className="max-w-xl text-sm leading-relaxed text-white/65">A WiSa observa a empresa como um sistema: cada decisão afeta a operação, a equipe e a experiência do cliente.</p>
            </div>
          </section>

          <section id="como-atuamos" className="relative overflow-clip px-5 py-24 lg:px-8 lg:py-32">
            <div className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl">
              <motion.div {...reveal} className="max-w-3xl">
                <span className="eyebrow">Como atuamos</span>
                <h2 className="section-title mt-5">Capacidades que se combinam no projeto.</h2>
                <p className="section-lead mt-5">A WiSa não trabalha com soluções prontas para todos os problemas. Compreendemos a realidade da empresa e combinamos as capacidades necessárias para desenvolver uma resposta executável.</p>
              </motion.div>
              <div className="mt-14 grid gap-5 md:grid-cols-2">
                {capabilities.map((item, index) => (
                  <motion.div key={item.title} {...reveal} transition={{ duration: 0.5, delay: index * 0.08 }}>
                    <SpotlightCard className="capability-card !p-0">
                      <Link to={item.href} className="group block p-7 sm:p-9">
                        <div className="flex items-start justify-between gap-5">
                          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#872d31]/10 text-[#872d31] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#872d31] group-hover:text-white">
                            <item.icon className="h-6 w-6" />
                          </div>
                          <span className="font-display text-5xl font-bold text-[#17233a]/10 transition-colors duration-500 group-hover:text-[#e4ad1a]/60">0{index + 1}</span>
                        </div>
                        <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-[#08649b]">{item.eyebrow}</p>
                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{item.title}</h3>
                        <p className="mt-4 leading-relaxed text-[#17233a]/65">{item.text}</p>
                        <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#872d31]">Conhecer esta atuação <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" /></span>
                        <span className="mt-5 block h-0.5 w-0 bg-gradient-to-r from-[#872d31] to-[#e4ad1a] transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                      </Link>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="metodologia" className="relative overflow-clip bg-[#0b1429] px-5 py-24 text-white lg:px-8 lg:py-32">
            <div className="dot-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_70%)]" aria-hidden="true" />
            <div className="animate-drift absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#e4ad1a]/10 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl">
              <motion.div {...reveal} className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
                <div>
                  <span className="eyebrow !text-[#f3c340]">Metodologia WiSa</span>
                  <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Seis etapas, uma direção.</h2>
                </div>
                <p className="max-w-2xl text-lg leading-relaxed text-white/65">Compreendemos antes de propor, estruturamos antes de implementar e acompanhamos a evolução das soluções desenvolvidas.</p>
              </motion.div>
              <MethodTimeline steps={method} />
            </div>
          </section>

          <section id="sobre" ref={aboutRef} className="relative overflow-clip bg-[#872d31] px-5 py-24 text-white lg:px-8 lg:py-32">
            <div className="animate-drift absolute -left-20 top-10 h-96 w-96 rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
            <div className="dot-grid-light absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_80%_50%,black,transparent_70%)]" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
              <motion.div {...reveal} className="mx-auto w-full max-w-sm">
                <motion.div style={{ y: photoY }} className="relative">
                  <div className="animate-orbit-slow absolute -inset-10 rounded-full border border-dashed border-[#f3c340]/55" aria-hidden="true"><span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f3c340] shadow-[0_0_18px_#f3c340]" /></div><div className="animate-orbit-rev absolute -inset-16 rounded-full border border-white/15" aria-hidden="true"><span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/100" /></div><div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(243,195,64,.28),transparent_70%)] blur-xl" aria-hidden="true" />
                  <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-[#872d31] p-3 shadow-[0_28px_80px_rgba(23,35,58,.3)]">
                    <img
                      src={fundadorWilliam}
                      alt="William Silva, fundador da WiSa Inteligência para Negócios"
                      className="aspect-square w-full rounded-[1.5rem] object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </motion.div>
              </motion.div>
              <motion.div {...reveal}>
                <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f3c340]">Sobre o fundador</span>
                <h2 className="mt-6 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Experiência para compreender. Estrutura para fazer acontecer.</h2>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
                  Sou William Silva, fundador da WiSa Inteligência para Negócios. Há mais de 15 anos conecto tecnologia, sistemas, processos, clientes e negócios.
                </p>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/80">
                  Minha atuação começa pela compreensão do problema: ouvir as necessidades, entender os fluxos da operação e identificar o que precisa ser estruturado antes de propor uma solução.
                </p>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/80">
                  A WiSa nasceu para organizar essa experiência em uma metodologia própria, ajudando empresas a vender melhor, operar melhor e crescer com mais previsibilidade.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {outcomes.slice(0, 4).map((outcome, index) => (
                    <motion.div
                      key={outcome}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + index * 0.1, duration: 0.5 }}
                      className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#f3c340]/60 hover:bg-white/15"
                    >
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f3c340] text-[#17233a]"><Check className="h-3.5 w-3.5" /></span>
                      <span className="text-sm font-medium leading-relaxed text-white/90">{outcome}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          <section id="desenvolvimento" className="relative overflow-clip px-5 py-24 lg:px-8 lg:py-32">
            <div className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_top,black,transparent_80%)]" aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl">
              <motion.div {...reveal} className="max-w-3xl">
                <span className="eyebrow">Aplicação da metodologia</span>
                <h2 className="section-title mt-5">Soluções desenvolvidas conforme a necessidade.</h2>
                <p className="section-lead mt-5">A partir do diagnóstico, a WiSa define o caminho adequado para cada realidade — com a profundidade necessária e sem empilhar serviços que não resolvem o problema.</p>
              </motion.div>
              <div className="relative mt-14 grid gap-6 md:grid-cols-3">
                <div className="absolute left-[16%] right-[16%] top-1/2 hidden h-px bg-gradient-to-r from-transparent via-[#e4ad1a]/60 to-transparent md:block" aria-hidden="true" />
                {[
                  ["01", "Compreender", "Reunião de diagnóstico gratuita para reconhecer o contexto, os sintomas e o que está travando o negócio."],
                  ["02", "Desenvolver", "Projeto, implantação, treinamento ou outra solução dimensionada a partir da necessidade encontrada."],
                  ["03", "Acompanhar", "Mensuração, correção de desvios e evolução para que a mudança se sustente na rotina."],
                ].map(([number, title, text], index) => (
                  <motion.article
                    key={title}
                    {...reveal}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="solution-panel gradient-border group relative overflow-hidden bg-[#17233a] text-white hover:shadow-[0_30px_90px_rgba(23,35,58,.28)]"
                  >
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#e4ad1a]/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-[#e4ad1a]/25" aria-hidden="true" />
                    <span className="relative font-display text-5xl font-bold text-[#f3c340]">{number}</span>
                    <h3 className="relative mt-12 font-display text-3xl font-bold">{title}</h3>
                    <p className="relative mt-4 leading-relaxed text-white/70">{text}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white px-5 py-20 lg:px-8 lg:py-24">
            <motion.div {...reveal} className="mx-auto max-w-7xl"><Link
              to="/cases-de-sucesso"
              className="group relative block overflow-hidden rounded-[2rem] border border-[#17233a]/10 bg-[#f7f3ec] shadow-[0_24px_75px_rgba(23,35,58,.10)] transition-all hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(23,35,58,.15)]"
              aria-label="Conhecer os cases de sucesso da WiSa"
            >
              <img
                src={casesImage}
                alt="WiSa Inteligência para Negócios — Cases de sucesso: transformação empresarial na prática"
                className="aspect-[1.91/1] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:animate-[shine_1.1s_ease-out]" aria-hidden="true" />
              <span className="absolute bottom-[5%] left-[5%] inline-flex items-center gap-2 rounded-xl bg-[#17233a] px-4 py-3 text-xs font-bold text-white shadow-lg transition-colors group-hover:bg-[#872d31] sm:px-6 sm:py-4 sm:text-sm">
                Conhecer os cases <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link></motion.div>
          </section>

          <DiagnosticSection />
        </main>

      </SiteChrome>
    </MotionConfig>
  );
};

export default Index;
