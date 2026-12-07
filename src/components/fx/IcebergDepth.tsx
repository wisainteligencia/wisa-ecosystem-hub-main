import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import icebergRaw from "@/assets/iceberg-wisa.svg?raw";

const svg = icebergRaw
  .replace(/<svg /, '<svg class="block h-auto w-full" ')
  .replace(/ width="1440" height="980"/, "");

const bubbles = [
  { left: "34%", size: 7, dur: 9, delay: 0 },
  { left: "42%", size: 5, dur: 12, delay: 2 },
  { left: "50%", size: 9, dur: 10, delay: 4 },
  { left: "58%", size: 6, dur: 13, delay: 1 },
  { left: "46%", size: 4, dur: 8, delay: 6 },
  { left: "62%", size: 8, dur: 11, delay: 3 },
  { left: "38%", size: 5, dur: 14, delay: 5 },
];

const layers = [
  { name: "Superfície", color: "#f3c340" },
  { name: "Jornada", color: "#6cc8ff" },
  { name: "Estrutura", color: "#3f8cf0" },
  { name: "Direção", color: "#1b62d2" },
];

const lists = [
  { name: "Superfície", items: ["Redes sociais e campanhas", "Atendimento percebido", "Vendas e faturamento"] },
  { name: "Jornada", items: ["Oferta e posicionamento", "Atendimento, CRM e propostas", "Pós-venda e recompra"] },
  { name: "Estrutura", items: ["Processos e responsabilidades", "Equipe e treinamento", "Sistemas e dados", "Entrega e logística", "Finanças e fluxo de caixa"] },
  { name: "Direção", items: ["Prioridades e decisões", "Indicadores e governança"] },
];

const IcebergDepth = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "center 40%"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]);
  const lift = useTransform(scrollYProgress, [0, 1], [30, 0]);

  return (
    <div ref={ref} className="relative">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#030816] shadow-[0_30px_90px_rgba(0,0,0,.35)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(70,168,255,.18),transparent_65%)]" />
        <motion.div style={reduce ? undefined : { clipPath: clip, y: lift }} className="relative">
          <div className="animate-bob" dangerouslySetInnerHTML={{ __html: svg }} role="img" aria-label="Iceberg conceitual da WiSa: o resultado visível é sustentado pela jornada de compras e pela estrutura empresarial." />
        </motion.div>
        {bubbles.map((bubble, index) => (
          <span
            key={index}
            className="bubble"
            style={{ left: bubble.left, width: bubble.size, height: bubble.size, animationDuration: `${bubble.dur}s`, animationDelay: `${bubble.delay}s` }}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030816] to-transparent" />
      </div>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-[0.16em] text-white/65" aria-hidden="true">
        {layers.map((layer, index) => (
          <li key={layer.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: layer.color, boxShadow: `0 0 12px ${layer.color}` }} />
            {layer.name}
            {index < layers.length - 1 && <span className="ml-4 text-white/25">↓</span>}
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 md:sr-only">
        {lists.map((layer, index) => (
          <div key={layer.name} className="rounded-2xl border border-white/10 bg-white/[.05] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: layers[index].color }}>{layer.name}</p>
            <ul className="mt-2 space-y-1 text-sm text-white/80">
              {layer.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IcebergDepth;
