import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Layers3, MessageCircle, Route, Sparkles, Users, Workflow } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CapabilityRing from "@/components/fx/CapabilityRing";
import SpotlightCard from "@/components/fx/SpotlightCard";
import SplitWords from "@/components/fx/SplitWords";
import DiagnosticSection from "@/components/site/DiagnosticSection";
import SiteChrome from "@/components/site/SiteChrome";
import { CALENDAR_URL, WHATSAPP_ATUACAO } from "@/lib/site";

const areas = {
  "estrutura-e-operacao": {
    number: "01",
    label: "Estrutura e operação",
    short: "Gestão e operação conectadas",
    icon: Layers3,
    headline: "Clareza para decidir. Estrutura para executar.",
    intro:
      "Organizamos a base da empresa para que prioridades, processos, responsabilidades e indicadores deixem de depender do improviso.",
    perspective:
      "Estruturar não é burocratizar. É tornar visível como o trabalho acontece, quem responde por cada decisão e o que precisa ser acompanhado para a empresa evoluir.",
    signals: [
      "Decisões e informações concentradas em poucas pessoas",
      "Retrabalho, urgências recorrentes e processos pouco claros",
      "Responsabilidades que se confundem entre áreas e pessoas",
      "Indicadores que não orientam as decisões do dia a dia",
      "Ferramentas adotadas antes da organização da operação",
    ],
    deliveries: [
      ["Direção e prioridades", "Organização dos objetivos, critérios de decisão e focos de atuação."],
      ["Processos e responsabilidades", "Mapeamento do fluxo real de trabalho, papéis, interfaces e pontos críticos."],
      ["Rotinas e indicadores", "Ritos de gestão e medidas que ajudam a acompanhar execução e resultado."],
      ["Arquitetura operacional", "Conexão entre pessoas, processos, sistemas e informações essenciais."],
    ],
    connection:
      "A estrutura operacional cria a base para a jornada comercial funcionar, para a tecnologia ser bem escolhida e para as pessoas sustentarem novas rotinas.",
  },
  "jornada-comercial": {
    number: "02",
    label: "Jornada comercial",
    short: "Da primeira conversa ao pós-venda",
    icon: Route,
    headline: "Uma jornada acompanhada de ponta a ponta.",
    intro:
      "Estruturamos atendimento, vendas, relacionamento e experiência do cliente como partes de um único fluxo — da descoberta da necessidade ao pós-venda.",
    perspective:
      "A jornada comercial não começa na proposta e não termina no fechamento. Ela conecta cada contato, decisão, promessa e entrega que influencia a percepção do cliente.",
    signals: [
      "Contatos e oportunidades se perdem durante o atendimento",
      "Cada pessoa vende ou atende de uma maneira diferente",
      "CRM utilizado apenas como cadastro ou sem rotina definida",
      "Pouca visibilidade sobre conversão, ciclo de venda e motivos de perda",
      "Pós-venda e relacionamento acontecem somente quando surge um problema",
    ],
    deliveries: [
      ["Mapa da jornada", "Leitura dos pontos de contato, expectativas, rupturas e oportunidades do cliente."],
      ["Processo comercial", "Organização das etapas, critérios, responsabilidades e passagens entre atendimento e operação."],
      ["CRM e relacionamento", "Definição de estrutura, dados, rotinas, automações e acompanhamento das oportunidades."],
      ["Experiência e evolução", "Indicadores, escuta do cliente, pós-venda e melhoria contínua da jornada."],
    ],
    connection:
      "A jornada comercial depende de uma operação capaz de cumprir o que foi prometido, de tecnologia que dê visibilidade e de pessoas preparadas para conduzir cada interação.",
  },
  "tecnologia-e-sistemas": {
    number: "03",
    label: "Tecnologia e sistemas",
    short: "Sistemas a serviço do negócio",
    icon: Workflow,
    headline: "Tecnologia que responde ao negócio — não o contrário.",
    intro:
      "Selecionamos, organizamos e integramos sistemas, automações e inteligência artificial a partir da necessidade real da operação.",
    perspective:
      "A ferramenta certa só produz resultado quando existe clareza sobre o problema, o processo, as pessoas envolvidas e a informação que precisa circular.",
    signals: [
      "Sistemas que não conversam e geram lançamentos duplicados",
      "Planilhas paralelas para compensar falhas do processo",
      "Ferramentas contratadas sem adoção ou uso consistente",
      "Atividades repetitivas que poderiam ser automatizadas",
      "Dados pouco confiáveis para decidir e acompanhar resultados",
    ],
    deliveries: [
      ["Diagnóstico tecnológico", "Leitura do ambiente atual, necessidades, riscos, sobreposições e lacunas."],
      ["Seleção e arquitetura", "Definição de critérios e combinação adequada de ERP, CRM, SaaS e outras soluções."],
      ["Integrações e automações", "Redução de tarefas manuais e melhoria do fluxo de dados entre processos."],
      ["Implantação e adoção", "Configuração orientada ao processo, acompanhamento do uso e evolução da solução."],
    ],
    connection:
      "A tecnologia materializa decisões da estrutura e da jornada. Por isso, sua implantação acontece conectada aos processos, aos indicadores e à capacidade da equipe.",
  },
  "desenvolvimento-de-pessoas": {
    number: "04",
    label: "Desenvolvimento de pessoas",
    short: "Capacidade para sustentar a mudança",
    icon: Users,
    headline: "Mudança só se sustenta quando as pessoas conseguem praticá-la.",
    intro:
      "Transformamos método em prática por meio de implantação assistida, capacitação, documentação e acompanhamento das equipes.",
    perspective:
      "Treinamento isolado informa. Desenvolvimento conectado ao trabalho ajuda a equipe a compreender, aplicar, medir e aprimorar novas formas de atuar.",
    signals: [
      "Mudanças que dependem sempre das mesmas pessoas",
      "Treinamentos sem aplicação clara na rotina de trabalho",
      "Conhecimento importante concentrado ou pouco documentado",
      "Baixa adesão a novos processos e sistemas",
      "Lideranças sem instrumentos para acompanhar a evolução da equipe",
    ],
    deliveries: [
      ["Capacidades necessárias", "Identificação dos conhecimentos e comportamentos exigidos pela nova operação."],
      ["Trilhas e conteúdos", "Percursos de aprendizagem conectados aos processos e desafios reais da empresa."],
      ["Implantação assistida", "Acompanhamento da aplicação para transformar orientação em rotina consistente."],
      ["Autonomia e continuidade", "Documentação, multiplicadores internos e mecanismos de desenvolvimento contínuo."],
    ],
    connection:
      "O desenvolvimento das pessoas atravessa todas as capacidades da WiSa e pode ser apoiado pelo Portal Educacional Digital quando o projeto exige um ambiente estruturado de formação.",
  },
} as const;

type AreaKey = keyof typeof areas;

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.5 },
};

const Atuacao = () => {
  const { slug } = useParams();
  const area = slug && slug in areas ? areas[slug as AreaKey] : null;

  useEffect(() => {
    if (!area) return;
    document.title = `${area.label} | WiSa Inteligência para Negócios`;
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = area.intro;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `https://hubwisa.com.br/atuacao/${slug}`;
  }, [area, slug]);

  if (!area) return <Navigate to="/" replace />;

  const Icon = area.icon;
  const order = Object.keys(areas) as AreaKey[];
  const pos = order.indexOf(slug as AreaKey);
  const prevKey = pos > 0 ? order[pos - 1] : null;
  const nextKey = pos < order.length - 1 ? order[pos + 1] : null;

  return (
    <SiteChrome whatsapp={WHATSAPP_ATUACAO}>
      <main>
        <section className="relative overflow-clip px-5 pb-24 pt-32 lg:px-8 lg:pb-28 lg:pt-40">
          <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" aria-hidden="true" />
          <div className="animate-drift absolute -right-40 top-12 h-[30rem] w-[30rem] rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
          <div className="animate-drift-slow absolute -left-44 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#08649b]/10 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <Link to="/#como-atuamos" className="group inline-flex items-center gap-2 text-sm font-bold text-[#872d31] transition-colors hover:text-[#6f2529]">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Todas as atuações
            </Link>
            <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
              <div>
                <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">
                  Capacidade integrada · {area.number}
                </motion.span>
                <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] text-[#17233a] sm:text-5xl lg:text-6xl">
                  <SplitWords text={area.headline} delay={0.1} />
                </h1>
                <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }} className="mt-7 max-w-3xl text-lg leading-relaxed text-[#17233a]/70 lg:text-xl">
                  {area.intro}
                </motion.p>
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.6 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a className="button-primary group" href={CALENDAR_URL} target="_blank" rel="noreferrer">
                    Agendar diagnóstico gratuito <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a className="button-secondary" href={WHATSAPP_ATUACAO} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> Falar pelo WhatsApp</a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="gradient-border relative overflow-hidden rounded-[2rem] bg-[#0b1429] p-7 text-white shadow-[0_30px_90px_rgba(23,35,58,.28)] sm:p-9"
              >
                <div className="dot-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-5">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#872d31] text-white shadow-[0_0_30px_rgba(135,45,49,.6)]"><Icon className="h-7 w-7" /></span>
                    <span className="font-display text-6xl font-bold text-white/10">{area.number}</span>
                  </div>
                  <div className="mt-6"><CapabilityRing current={slug as string} /></div>
                  <p className="mt-12 text-xs font-bold uppercase tracking-[0.16em] text-[#f3c340]">{area.label}</p>
                  <p className="mt-3 font-display text-2xl font-bold">{area.short}</p>
                  <p className="mt-4 leading-relaxed text-white/65">{area.perspective}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="relative overflow-clip bg-[#17233a] px-5 py-20 text-white lg:px-8 lg:py-28">
          <div className="dot-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_50%,black,transparent_70%)]" aria-hidden="true" />
          <div className="animate-drift absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#872d31]/30 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <motion.div {...reveal}>
              <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f3c340]">Quando essa atuação se torna necessária</span>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Sinais que merecem ser compreendidos antes de escolher uma solução.</h2>
            </motion.div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {area.signals.map((signal, index) => (
                <motion.li key={signal} {...reveal} transition={{ duration: 0.5, delay: index * 0.07 }}>
                  <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-[#f3c340]/50">
                    <div className="flex items-start gap-3 p-5">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f3c340]/15 text-[#f3c340]"><Check className="h-3.5 w-3.5" /></span>
                      <span className="leading-relaxed text-white/80">{signal}</span>
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative overflow-clip px-5 py-24 lg:px-8 lg:py-32">
          <div className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <motion.div {...reveal} className="max-w-3xl">
              <span className="eyebrow">Como a WiSa atua</span>
              <h2 className="section-title mt-5">O trabalho é desenhado a partir do diagnóstico.</h2>
              <p className="section-lead mt-5">Estas são capacidades que podem compor a arquitetura do projeto. A combinação e a profundidade dependem da realidade encontrada.</p>
            </motion.div>
            <div className="relative mt-14 grid gap-5 md:grid-cols-2">
              {area.deliveries.map(([title, text], index) => (
                <motion.div key={title} {...reveal} transition={{ duration: 0.5, delay: index * 0.07 }}>
                  <SpotlightCard className="capability-card group !p-0 h-full">
                    <article className="p-7 sm:p-9">
                      <div className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#872d31]/10 font-display text-sm font-bold text-[#872d31] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#872d31] group-hover:text-white">0{index + 1}</span>
                        <Sparkles className="h-5 w-5 text-[#e0a719] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125" />
                      </div>
                      <h3 className="mt-7 font-display text-2xl font-bold">{title}</h3>
                      <p className="mt-4 leading-relaxed text-[#17233a]/65">{text}</p>
                      <span className="mt-6 block h-0.5 w-0 bg-gradient-to-r from-[#872d31] to-[#e4ad1a] transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                    </article>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 lg:px-8 lg:py-24">
          <motion.div {...reveal} className="gradient-border relative mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[2rem] bg-[#f7f3ec] p-7 shadow-[0_20px_60px_rgba(23,35,58,.06)] md:p-10 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <div className="animate-drift absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#08649b]">Uma capacidade dentro do todo</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.035em]">Nenhuma frente atua isoladamente.</h2>
            </div>
            <p className="relative text-lg leading-relaxed text-[#17233a]/70">{area.connection}</p>
          </motion.div>
        </section>

        <section className="relative overflow-clip px-5 py-24 lg:px-8 lg:py-28">
          <div className="relative mx-auto max-w-7xl">
            <motion.div {...reveal} className="max-w-3xl">
              <span className="eyebrow">Outras capacidades da WiSa</span>
              <h2 className="section-title mt-5">Uma arquitetura integrada para cada realidade.</h2>
            </motion.div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {(Object.entries(areas) as [AreaKey, (typeof areas)[AreaKey]][]).filter(([key]) => key !== slug).map(([key, item], index) => {
                const ItemIcon = item.icon;
                return (
                  <motion.div key={key} {...reveal} transition={{ duration: 0.5, delay: index * 0.08 }}>
                    <SpotlightCard className="capability-card !p-0 h-full">
                      <Link to={`/atuacao/${key}`} className="group block h-full p-6">
                        <ItemIcon className="h-7 w-7 text-[#872d31] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                        <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#08649b]">{item.label}</p>
                        <p className="mt-2 font-display text-xl font-bold">{item.short}</p>
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#872d31]">Conhecer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" /></span>
                      </Link>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-5 pb-8 lg:px-8" aria-label="Navegar entre as frentes de atuação">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
            {prevKey ? (
              <Link to={`/atuacao/${prevKey}`} className="group rounded-2xl border border-[#17233a]/10 bg-white/70 p-6 transition-all hover:-translate-y-1 hover:border-[#872d31]/40 hover:shadow-[0_20px_60px_rgba(23,35,58,.1)]">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#08649b]"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Frente anterior</span>
                <p className="mt-3 font-display text-xl font-bold">{areas[prevKey].label}</p>
                <p className="mt-1 text-sm text-[#17233a]/60">{areas[prevKey].short}</p>
              </Link>
            ) : (
              <Link to="/#como-atuamos" className="group rounded-2xl border border-[#17233a]/10 bg-white/70 p-6 transition-all hover:-translate-y-1 hover:border-[#872d31]/40">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#08649b]"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Início</span>
                <p className="mt-3 font-display text-xl font-bold">Voltar ao início do site</p>
                <p className="mt-1 text-sm text-[#17233a]/60">Ver todas as atuações da WiSa</p>
              </Link>
            )}
            {nextKey ? (
              <Link to={`/atuacao/${nextKey}`} className="group rounded-2xl bg-[#17233a] p-6 text-right text-white transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(23,35,58,.3)]">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#f3c340]">Próxima frente <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                <p className="mt-3 font-display text-xl font-bold">{areas[nextKey].label}</p>
                <p className="mt-1 text-sm text-white/65">{areas[nextKey].short}</p>
              </Link>
            ) : (
              <Link to="/cases-de-sucesso" className="group rounded-2xl bg-[#17233a] p-6 text-right text-white transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(23,35,58,.3)]">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#f3c340]">Próximo passo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                <p className="mt-3 font-display text-xl font-bold">Ver os cases de sucesso</p>
                <p className="mt-1 text-sm text-white/65">Projetos que mostram a atuação na prática</p>
              </Link>
            )}
          </div>
          <div className="mx-auto mt-4 flex max-w-7xl justify-center">
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-sm font-bold text-[#872d31] hover:underline">↑ Voltar ao topo desta página</button>
          </div>
        </section>

        <DiagnosticSection whatsapp={WHATSAPP_ATUACAO} />
      </main>
    </SiteChrome>
  );
};

export default Atuacao;
