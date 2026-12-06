import { Layers3, Route, Users, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import logoWisa from "@/assets/logo-wisa.png";

const items = [
  { key: "estrutura-e-operacao", label: "Estrutura", icon: Layers3, angle: -90 },
  { key: "jornada-comercial", label: "Jornada", icon: Route, angle: 0 },
  { key: "tecnologia-e-sistemas", label: "Tecnologia", icon: Workflow, angle: 90 },
  { key: "desenvolvimento-de-pessoas", label: "Pessoas", icon: Users, angle: 180 },
];

const pos = (a: number, r = 38) => ({ left: `${50 + r * Math.cos((a * Math.PI) / 180)}%`, top: `${50 + r * Math.sin((a * Math.PI) / 180)}%` });

// Diagrama das 4 capacidades ligadas ao centro; destaca a atual e leva às demais.
const CapabilityRing = ({ current }: { current: string }) => (
  <div className="relative mx-auto aspect-square w-full max-w-[340px]">
    <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(228,173,26,.22),transparent_70%)] blur-xl" aria-hidden="true" />
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="50" cy="50" r="38" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth=".4" strokeDasharray="1.2 2" />
      {items.map((item) => {
        const x = 50 + 38 * Math.cos((item.angle * Math.PI) / 180);
        const y = 50 + 38 * Math.sin((item.angle * Math.PI) / 180);
        const on = item.key === current;
        return <line key={item.key} x1="50" y1="50" x2={x} y2={y} stroke={on ? "#f3c340" : "#fff"} strokeOpacity={on ? 0.9 : 0.18} strokeWidth={on ? 0.7 : 0.4} />;
      })}
    </svg>
    <div className="animate-orbit-slow absolute inset-[9%]" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="h-full w-full"><circle cx="50" cy="50" r="48" fill="none" stroke="#f3c340" strokeOpacity=".6" strokeWidth=".5" strokeDasharray="10 140" strokeLinecap="round" /></svg>
    </div>
    <div className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0b1429] shadow-[0_0_40px_rgba(228,173,26,.25)]">
      <img src={logoWisa} alt="WiSa" className="h-11 w-11 object-contain brightness-0 invert" />
    </div>
    {items.map((item) => {
      const on = item.key === current;
      return (
        <Link
          key={item.key}
          to={`/atuacao/${item.key}`}
          aria-label={`${item.label}${on ? " (página atual)" : ""}`}
          aria-current={on ? "page" : undefined}
          style={pos(item.angle)}
          className={`group absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center gap-1 transition-transform hover:scale-110 ${on ? "scale-110" : ""}`}
        >
          {on && <span className="animate-ring-pulse absolute h-14 w-14 rounded-full border-2 border-[#f3c340]" aria-hidden="true" />}
          <span className={`relative grid h-14 w-14 place-items-center rounded-full border transition-colors ${on ? "border-[#f3c340] bg-[#f3c340] text-[#17233a] shadow-[0_0_30px_rgba(243,195,64,.6)]" : "border-white/25 bg-white/10 text-white/85 group-hover:border-[#f3c340]/70"}`}>
            <item.icon className="h-6 w-6" />
          </span>
          <span className={`absolute top-full mt-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] ${on ? "text-[#f3c340]" : "text-white/60"}`}>{item.label}</span>
        </Link>
      );
    })}
  </div>
);

export default CapabilityRing;
