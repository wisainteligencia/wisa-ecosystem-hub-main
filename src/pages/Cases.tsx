import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BarChart3, Check, Quote, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SpotlightCard from "@/components/fx/SpotlightCard";
import SplitWords from "@/components/fx/SplitWords";
import DiagnosticSection from "@/components/site/DiagnosticSection";
import SiteChrome from "@/components/site/SiteChrome";
import { WHATSAPP_CASES } from "@/lib/site";

const cases = [
  {
    number: "01",
    segment: "Comércio, indústria e serviços",
    title: "Implantação de sistemas e consultoria empresarial",
    challenge:
      "Pequenos e médios empreendedores precisavam organizar vendas, financeiro, emissão fiscal, presença digital e automação comercial.",
    diagnosis:
      "A operação dependia de controles fragmentados, processos manuais e pouca integração entre gestão, obrigações fiscais e relacionamento com o mercado.",
    actions: [
      "Mapeamento de processos e necessidades reais da operação.",
      "Implantação, configuração e treinamento em ERP e soluções SaaS.",
      "Apoio em certificado digital, emissão fiscal e automação comercial.",
      "Organização da presença digital, marketplaces e canais de atendimento.",
    ],
    result: "30+ empresas atendidas",
    evidence:
      "Redução registrada de até 40% no tempo de emissão de notas e ganho de até 25% em eficiência operacional nos cenários acompanhados.",
    fronts: ["Estrutura e operação", "Tecnologia e sistemas", "Desenvolvimento de pessoas"],
  },
  {
    number: "02",
    segment: "Clínica veterinária e pet shop",
    title: "Integração e otimização de sistemas",
    challenge:
      "Três sistemas diferentes dividiam fiscal, financeiro, vendas e prontuários, gerando retrabalho, custos e falhas no atendimento.",
    diagnosis:
      "A fragmentação tecnológica escondia o fluxo completo da operação e obrigava a equipe a repetir lançamentos e conferências.",
    actions: [
      "Pesquisa e seleção de uma solução integrada.",
      "Intermediação entre gestão, equipe e fornecedores.",
      "Coordenação da migração de dados e reorganização dos fluxos.",
      "Treinamento da equipe para adoção da nova rotina.",
    ],
    result: "3 sistemas reunidos em 1",
    evidence:
      "Dados centralizados, redução de erros e custos, menos retrabalho e atendimento mais ágil para clientes e equipe.",
    fronts: ["Estrutura e operação", "Tecnologia e sistemas", "Desenvolvimento de pessoas"],
  },
  {
    number: "03",
    segment: "Clínica médica e franquia",
    title: "Aceleração operacional e comercial de unidade de saúde",
    challenge:
      "Uma unidade recém-inaugurada precisava estruturar atendimento, gestão de equipe, rotina comercial e acompanhamento de metas.",
    diagnosis:
      "Recepção com atuação apenas administrativa, ausência de cadência comercial, alto índice de faltas e desalinhamento entre operação e corpo clínico.",
    actions: [
      "Análise da jornada do paciente e dos gargalos de atendimento.",
      "Formação da equipe e desenvolvimento de postura comercial na recepção.",
      "Criação do call center e de uma rotina ativa de confirmação e relacionamento.",
      "Gestão de custos, contratos, indicadores e desempenho da unidade.",
    ],
    result: "100% das metas alcançadas",
    evidence:
      "Metas da franqueadora cumpridas durante a gestão, com evolução comercial, redução de faltas e processos administrativos mais eficientes.",
    fronts: ["Estrutura e operação", "Jornada comercial", "Desenvolvimento de pessoas"],
  },
  {
    number: "04",
    segment: "Artesanato, produção e e-commerce",
    title: "Transformação digital e crescimento de receita",
    challenge:
      "Um negócio tradicional precisava ampliar sua presença digital, organizar pedidos, produção, logística e pós-venda para crescer além do mercado local.",
    diagnosis:
      "Baixa captação digital, vendas concentradas localmente, processos manuais, atrasos de produção e ausência de acompanhamento comercial estruturado.",
    actions: [
      "Marketing digital, redes sociais e campanhas patrocinadas.",
      "Criação de loja virtual e expansão para vendas regionais.",
      "Implantação de ERP para integrar pedidos, financeiro e produção.",
      "Rotinas de produção, logística, CRM, cadência comercial e pós-venda.",
    ],
    result: "R$ 300 mil de receita anual",
    evidence:
      "Digitalização da operação, vendas fora do mercado local, redução de atrasos, processos automatizados e maior recorrência de clientes.",
    fronts: ["Estrutura e operação", "Jornada comercial", "Tecnologia e sistemas"],
  },
  {
    number: "05",
    segment: "Serviços B2B",
    title: "Diagnóstico e auditoria comercial",
    challenge:
      "A empresa não conseguia visualizar em quais etapas do processo comercial as oportunidades e a receita estavam sendo perdidas.",
    diagnosis:
      "Decisões baseadas em percepção, ausência de indicadores consistentes e pouca previsibilidade sobre o funil e a receita futura.",
    actions: [
      "Mapeamento completo do processo e da jornada comercial.",
      "Identificação de gargalos e definição de indicadores prioritários.",
      "Estruturação do CRM e de painéis de acompanhamento.",
      "Automação de rotinas de comunicação e gestão das oportunidades.",
    ],
    result: "+12% na receita prevista",
    evidence:
      "Evolução registrada da receita prevista em 30 dias, de R$ 433 mil para R$ 485 mil, acompanhada de melhora na conversão do funil.",
    fronts: ["Jornada comercial", "Tecnologia e sistemas", "Estrutura e operação"],
  },
  {
    number: "06",
    segment: "Tecnologia e SaaS",
    title: "Ecossistema de vendas integrado",
    challenge:
      "Ciclo de vendas longo, baixa taxa de agendamento e reuniões com contatos sem poder de decisão limitavam o crescimento comercial.",
    diagnosis:
      "A jornada não possuía critérios claros de qualificação, continuidade ou automação para conduzir os contatos até a decisão.",
    actions: [
      "Configuração do CRM e das etapas do processo comercial.",
      "Criação de scripts e critérios de qualificação para decisores.",
      "Automação de sequências de contato e acompanhamento.",
      "Uso de atendimento virtual para qualificação inicial contínua.",
    ],
    result: "Ciclo de vendas 15% menor",
    evidence:
      "Ciclo reduzido de 45 para 38 dias, taxa de agendamento ampliada de 10% para 22% e evolução do fechamento de 12% para 19%.",
    fronts: ["Jornada comercial", "Tecnologia e sistemas", "Desenvolvimento de pessoas"],
  },
  {
    number: "07",
    segment: "Comércio digital",
    title: "Gestão contínua e otimização de performance",
    challenge:
      "A operação enfrentava oscilações de receita, campanhas com resultados pontuais e aumento progressivo do custo de aquisição.",
    diagnosis:
      "Faltavam uma rotina de leitura de dados, experimentação contínua e conexão entre campanhas, páginas, CRM e conversão.",
    actions: [
      "Acompanhamento recorrente das métricas de desempenho.",
      "Testes de campanhas, argumentos e páginas de conversão.",
      "Integração entre análise, mídia, CRM e acompanhamento comercial.",
      "Refinamento do funil a partir dos aprendizados de cada ciclo.",
    ],
    result: "ROI ampliado de 1,2x para 3,6x",
    evidence:
      "Melhoria registrada do retorno das campanhas e redução do custo de aquisição de R$ 120 para R$ 62 no período acompanhado.",
    fronts: ["Jornada comercial", "Tecnologia e sistemas", "Estrutura e operação"],
  },
] as const;

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.5 },
};

const setMeta = (name: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.name = name;
    document.head.appendChild(element);
  }
  element.content = content;
};

const ALL = "Todas as frentes";

const pattern = [
  ["01", "Compreender", "Reconhecer a dor, o contexto e os efeitos sobre a empresa."],
  ["02", "Diagnosticar", "Tornar visíveis processos, lacunas, prioridades e oportunidades."],
  ["03", "Implantar", "Conectar pessoas, rotinas e tecnologia em uma execução assistida."],
  ["04", "Evoluir", "Acompanhar indicadores, corrigir rotas e ampliar a autonomia."],
];

const Cases = () => {
  const [filter, setFilter] = useState<string>(ALL);

  const fronts = useMemo(() => [ALL, ...Array.from(new Set(cases.flatMap((item) => item.fronts as readonly string[])))], []);
  const visible = cases.filter((item) => filter === ALL || (item.fronts as readonly string[]).includes(filter));

  useEffect(() => {
    document.title = "Cases de Sucesso | WiSa Inteligência para Negócios";
    setMeta(
      "description",
      "Conheça projetos reais conduzidos pela WiSa em estrutura empresarial, jornada comercial, tecnologia, sistemas e desenvolvimento de pessoas.",
    );
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://hubwisa.com.br/cases-de-sucesso";
  }, []);

  return (
    <SiteChrome active="cases" whatsapp={WHATSAPP_CASES}>
      <main>
        <section className="relative overflow-clip px-5 pb-24 pt-32 lg:px-8 lg:pb-28 lg:pt-40">
          <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" aria-hidden="true" />
          <div className="animate-drift absolute -right-40 top-12 h-[30rem] w-[30rem] rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
          <div className="animate-drift-slow absolute -left-44 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#08649b]/10 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <Link to="/" className="group inline-flex items-center gap-2 text-sm font-bold text-[#872d31] transition-colors hover:text-[#6f2529]">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Voltar ao site principal
            </Link>
            <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
              <div>
                <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">Evidências de uma atuação integrada</motion.span>
                <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] text-[#17233a] sm:text-5xl lg:text-6xl">
                  <SplitWords text="Cases de sucesso que mostram a transformação na prática." delay={0.1} />
                </h1>
                <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-7 max-w-3xl text-lg leading-relaxed text-[#17233a]/70 lg:text-xl">
                  Experiências profissionais e projetos conduzidos pela WiSa em diferentes momentos, hoje reunidos por uma mesma forma de atuar: compreender a realidade, organizar a solução, implantar e acompanhar a evolução.
                </motion.p>
              </div>
              <motion.aside
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="gradient-border relative overflow-hidden rounded-[2rem] bg-[#0b1429] p-7 text-white shadow-[0_30px_90px_rgba(23,35,58,.28)] sm:p-9"
              >
                <div className="dot-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="animate-drift absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#e4ad1a]/25 blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <Quote className="h-9 w-9 text-[#f3c340]" />
                  <p className="mt-7 font-display text-2xl font-bold">Não são soluções isoladas.</p>
                  <p className="mt-4 leading-relaxed text-white/65">Os projetos conectam diagnóstico, gestão, jornada comercial, tecnologia e desenvolvimento das pessoas conforme o problema encontrado.</p>
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4"><strong className="font-display text-4xl">7</strong><span className="mt-1 block text-xs text-white/65">núcleos documentados</span></div>
                    <div className="rounded-2xl bg-[#e4ad1a] p-4 text-[#17233a]"><strong className="font-display text-4xl">4</strong><span className="mt-1 block text-xs text-[#17233a]/65">frentes conectadas</span></div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        <section className="relative overflow-clip bg-[#17233a] px-5 py-20 text-white lg:px-8 lg:py-24">
          <div className="dot-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_50%,black,transparent_70%)]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <motion.div {...reveal}>
              <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f3c340]">Uma trajetória, uma marca</span>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Experiências profissionais transformadas em capacidade institucional.</h2>
            </motion.div>
            <motion.p {...reveal} className="text-lg leading-relaxed text-white/70">Parte desses trabalhos aconteceu em atuações profissionais, parcerias ou estruturas anteriores à consolidação atual da marca. Todos integram a trajetória técnica que sustenta a WiSa Inteligência para Negócios e são apresentados aqui como evidências dessa evolução.</motion.p>
          </div>
        </section>

        <section id="projetos" className="relative overflow-clip px-5 py-24 lg:px-8 lg:py-32">
          <div className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <motion.div {...reveal} className="max-w-3xl">
              <span className="eyebrow">Projetos documentados</span>
              <h2 className="section-title mt-5">Dores diferentes. Uma mesma lógica de transformação.</h2>
              <p className="section-lead mt-5">Os clientes permanecem anonimizados quando a exposição do nome não é necessária. O foco está no desafio, na atuação e no resultado produzido.</p>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtrar cases por frente de atuação">
              {fronts.map((front) => {
                const on = filter === front;
                return (
                  <button
                    key={front}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(front)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${on ? "border-[#872d31] bg-[#872d31] text-white shadow-[0_10px_30px_rgba(135,45,49,.25)]" : "border-[#17233a]/15 bg-white/60 text-[#17233a]/70 hover:-translate-y-0.5 hover:border-[#872d31]/40 hover:text-[#872d31]"}`}
                  >
                    {front}
                  </button>
                );
              })}
              <span className="ml-1 text-sm text-[#17233a]/50" aria-live="polite">{visible.length} {visible.length === 1 ? "case" : "cases"}</span>
            </div>

            <div className="mt-10 space-y-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((item) => (
                  <motion.article
                    key={item.number}
                    layout
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45 }}
                  >
                    <SpotlightCard glow="rgba(228,173,26,.14)" className="group rounded-[2rem] border border-[#17233a]/10 bg-white/70 shadow-[0_22px_70px_rgba(23,35,58,.06)] transition-shadow duration-500 hover:shadow-[0_30px_90px_rgba(23,35,58,.12)]">
                      <div className="grid lg:grid-cols-[.36fr_.64fr]">
                        <div className="relative flex flex-col justify-between overflow-hidden bg-[#f0ebe1] p-7 sm:p-9">
                          <div className="animate-drift-slow absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
                          <div className="relative">
                            <span className="font-display text-6xl font-bold text-[#872d31]/15 transition-colors duration-500 group-hover:text-[#872d31]/35">{item.number}</span>
                            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#08649b]">{item.segment}</p>
                            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h3>
                          </div>
                          <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#872d31] p-5 text-white">
                            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/20 opacity-0 group-hover:animate-[shine_1.2s_ease-out]" aria-hidden="true" />
                            <BarChart3 className="relative h-5 w-5 text-[#f3c340]" />
                            <p className="relative mt-4 text-xs font-bold uppercase tracking-[0.14em] text-white/55">Resultado em destaque</p>
                            <p className="relative mt-2 font-display text-xl font-bold">{item.result}</p>
                          </div>
                        </div>

                        <div className="p-7 sm:p-9 lg:p-10">
                          <div className="grid gap-7 md:grid-cols-2">
                            <div>
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#872d31]">Desafio</p>
                              <p className="mt-3 leading-relaxed text-[#17233a]/70">{item.challenge}</p>
                            </div>
                            <div>
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#872d31]">Diagnóstico</p>
                              <p className="mt-3 leading-relaxed text-[#17233a]/70">{item.diagnosis}</p>
                            </div>
                          </div>
                          <div className="mt-8 border-t border-[#17233a]/10 pt-8">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#08649b]">Atuação realizada</p>
                            <ul className="mt-4 grid gap-3 md:grid-cols-2">
                              {item.actions.map((action) => (
                                <li key={action} className="flex items-start gap-3 text-sm leading-relaxed text-[#17233a]/70"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#872d31]" />{action}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="mt-8 rounded-2xl border border-[#e4ad1a]/35 bg-[#e4ad1a]/10 p-5">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#17233a]/55"><Sparkles className="h-3.5 w-3.5 text-[#e0a719]" /> Evidência de evolução</p>
                            <p className="mt-2 leading-relaxed text-[#17233a]/75">{item.evidence}</p>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {item.fronts.map((front) => (
                              <button
                                key={front}
                                type="button"
                                onClick={() => { setFilter(front); document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" }); }}
                                className="rounded-full border border-[#17233a]/10 bg-[#f7f3ec] px-3 py-1.5 text-xs font-semibold text-[#17233a]/65 transition-colors hover:border-[#872d31]/40 hover:text-[#872d31]"
                              >
                                {front}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="relative overflow-clip bg-[#0b1429] px-5 py-24 text-white lg:px-8 lg:py-28">
          <div className="dot-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_70%)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <motion.div {...reveal} className="max-w-3xl">
              <span className="eyebrow !text-[#f3c340]">O padrão WiSa</span>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">O que se repete não é a solução. É o método.</h2>
            </motion.div>
            <div className="relative mt-14">
              <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-[#e4ad1a] via-[#f3c340] to-[#872d31] shadow-[0_0_18px_rgba(243,195,64,.7)] md:block" aria-hidden="true" />
              <ol className="grid gap-6 md:grid-cols-4">
                {pattern.map(([number, title, text], index) => (
                  <motion.li key={number} {...reveal} transition={{ duration: 0.5, delay: index * 0.1 }} className="relative">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#e4ad1a]/70 bg-[#0b1429] font-display text-sm font-bold text-[#f3c340] shadow-[0_0_28px_rgba(228,173,26,.35)]">{number}</span>
                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/[.04] p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e4ad1a]/50 hover:bg-white/[.08]">
                      <h3 className="font-display text-xl font-bold">{title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/65">{text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <DiagnosticSection whatsapp={WHATSAPP_CASES} />
      </main>
    </SiteChrome>
  );
};

export default Cases;
