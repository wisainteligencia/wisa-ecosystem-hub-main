import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import SplitWords from "@/components/fx/SplitWords";
import SiteChrome from "@/components/site/SiteChrome";

const sections = [
  { n: "1", id: "secao-1", title: "Nosso compromisso", body: (<>A WiSa Inteligência para Negócios respeita sua privacidade e trata dados pessoais com transparência, segurança e finalidade legítima, de acordo com a Lei Geral de Proteção de Dados Pessoais (LGPD).</>) },
  { n: "2", id: "secao-2", title: "Dados que podemos coletar", body: (<>Podemos receber dados informados por você em contatos, formulários ou agendamentos, como nome, empresa, telefone, e-mail e conteúdo da mensagem. Também podemos coletar informações técnicas de navegação, como endereço IP, dispositivo, páginas acessadas e dados estatísticos por meio de cookies e ferramentas de análise.</>) },
  { n: "3", id: "secao-3", title: "Como utilizamos os dados", body: (<>Usamos essas informações para responder solicitações, realizar atendimentos e diagnósticos, prestar e melhorar nossos serviços, manter a segurança do site, compreender o uso de nossos canais e cumprir obrigações legais ou regulatórias.</>) },
  { n: "4", id: "secao-4", title: "Cookies e medição", body: (<>O site pode utilizar cookies necessários ao funcionamento e ferramentas como o Google Analytics para gerar métricas agregadas de acesso e desempenho. Você pode restringir cookies nas configurações do navegador, embora isso possa afetar algumas funcionalidades.</>) },
  { n: "5", id: "secao-5", title: "Compartilhamento e armazenamento", body: (<>Não comercializamos dados pessoais. Informações podem ser tratadas por fornecedores de tecnologia, hospedagem, comunicação e análise estritamente para viabilizar nossas atividades, observando medidas de segurança e confidencialidade, ou quando houver obrigação legal.</>) },
  { n: "6", id: "secao-6", title: "Seus direitos", body: (<>Nos termos da LGPD, você pode solicitar confirmação e acesso aos dados, correção, anonimização, bloqueio ou eliminação quando aplicável, informação sobre compartilhamentos, portabilidade, revogação do consentimento e revisão de decisões automatizadas.</>) },
  { n: "7", id: "secao-7", title: "Segurança e retenção", body: (<>Adotamos medidas razoáveis para proteger os dados contra acesso não autorizado, perda, alteração ou divulgação. As informações são mantidas somente pelo período necessário às finalidades informadas, à defesa de direitos e ao cumprimento de obrigações legais.</>) },
  { n: "8", id: "secao-8", title: "Contato", body: (<>Para dúvidas ou solicitações relacionadas à privacidade e aos seus dados pessoais, escreva para <a className="font-semibold text-[#872d31] underline" href="mailto:contato@hubwisa.com.br">contato@hubwisa.com.br</a> ou ligue para <a className="font-semibold text-[#872d31] underline" href="tel:+553231980374">(32) 3198-0374</a>.</>) },
  { n: "9", id: "secao-9", title: "Alterações desta política", body: (<>Esta política poderá ser atualizada para refletir mudanças legais, tecnológicas ou operacionais. A versão vigente e sua data de atualização permanecerão disponíveis nesta página.</>) },
];

const PoliticaPrivacidade = () => {
  useEffect(() => {
    document.title = "Política de Privacidade | WiSa Inteligência para Negócios";
  }, []);

  return (
    <SiteChrome>
      <main>
        <section className="relative overflow-clip px-5 pb-16 pt-32 lg:px-8 lg:pb-20 lg:pt-40">
          <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" aria-hidden="true" />
          <div className="animate-drift absolute -right-40 top-8 h-[26rem] w-[26rem] rounded-full bg-[#e4ad1a]/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <Link to="/" className="group inline-flex items-center gap-2 text-sm font-bold text-[#872d31] hover:text-[#6f2529]">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Voltar ao site
            </Link>
            <div className="mt-10 flex items-start gap-6">
              <div>
                <span className="eyebrow">Transparência e proteção de dados</span>
                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  <SplitWords text="Política de Privacidade" delay={0.1} />
                </h1>
                <p className="mt-5 text-sm text-[#17233a]/55">Última atualização: 6 de agosto de 2026.</p>
              </div>
              <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="animate-bob ml-auto hidden h-24 w-24 shrink-0 place-items-center rounded-3xl bg-[#17233a] text-[#f3c340] shadow-[0_20px_60px_rgba(23,35,58,.3)] md:grid">
                <ShieldCheck className="h-11 w-11" />
              </motion.span>
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 lg:px-8 lg:pb-32">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.34fr_.66fr]">
            <nav aria-label="Índice da política" className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#08649b]">Nesta página</p>
              <ol className="mt-4 space-y-1 border-l border-[#17233a]/10">
                {sections.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-[#17233a]/65 transition-colors hover:border-[#872d31] hover:text-[#872d31]">
                      {item.n}. {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="space-y-5">
              {sections.map((item) => (
                <motion.section
                  key={item.id}
                  id={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45 }}
                  className="group relative overflow-hidden rounded-3xl border border-[#17233a]/10 bg-white/70 p-7 shadow-[0_16px_50px_rgba(23,35,58,.05)] transition-shadow hover:shadow-[0_22px_70px_rgba(23,35,58,.1)] sm:p-9"
                >
                  <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#872d31] to-[#e4ad1a] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  <span className="font-display text-5xl font-bold text-[#872d31]/10">{item.n}</span>
                  <h2 className="-mt-2 font-display text-2xl font-bold text-[#17233a]">{item.title}</h2>
                  <div className="mt-3 text-base leading-8 text-[#17233a]/75">{item.body}</div>
                </motion.section>
              ))}
            </div>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
};

export default PoliticaPrivacidade;
