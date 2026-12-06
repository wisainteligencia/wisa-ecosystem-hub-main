import { Layers3, Route, Users, Workflow } from "lucide-react";
import logoWisa from "@/assets/logo-wisa.png";

const nodes = [
  { label: "Estrutura", icon: Layers3, color: "#872d31", angle: -90 },
  { label: "Jornada comercial", icon: Route, color: "#08649b", angle: 0 },
  { label: "Tecnologia", icon: Workflow, color: "#b8820a", angle: 90 },
  { label: "Pessoas", icon: Users, color: "#2f8f4e", angle: 180 },
];

const sats = [
  { r: 34, a: 20, s: 7 },
  { r: 48, a: 140, s: 9 },
  { r: 34, a: 230, s: 6 },
  { r: 20, a: 310, s: 8 },
];

const pos = (r: number, a: number) => ({
  left: `${50 + r * Math.cos((a * Math.PI) / 180)}%`,
  top: `${50 + r * Math.sin((a * Math.PI) / 180)}%`,
});

const OrbitHero = () => (
  <div className="relative mx-auto aspect-square w-full max-w-[560px]" role="img" aria-label="Estrutura, jornada comercial, tecnologia e pessoas conectadas em torno da WiSa">
    <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(228,173,26,.28),rgba(8,100,155,.10)_55%,transparent_72%)] blur-2xl" />

    <svg viewBox="0 0 100 100" className="absolute inset-[11%] h-[78%] w-[78%]" aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="none" stroke="#17233a" strokeOpacity=".14" strokeWidth=".35" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#17233a" strokeOpacity=".12" strokeWidth=".35" strokeDasharray="1.2 2.2" />
      <circle cx="50" cy="50" r="20" fill="none" stroke="#872d31" strokeOpacity=".22" strokeWidth=".35" />
    </svg>

    <div className="animate-orbit absolute inset-[11%]" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="48" fill="none" stroke="#e4ad1a" strokeOpacity=".7" strokeWidth=".5" strokeDasharray="14 120" strokeLinecap="round" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#08649b" strokeOpacity=".5" strokeWidth=".5" strokeDasharray="10 90" strokeLinecap="round" />
      </svg>
      {sats.map((sat, index) => (
        <span
          key={index}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e4ad1a] shadow-[0_0_14px_rgba(228,173,26,.9)]"
          style={{ ...pos(sat.r, sat.a), width: sat.s, height: sat.s }}
        />
      ))}
      {nodes.map((node) => (
        <div key={node.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={pos(48, node.angle)}>
          <div className="animate-orbit-rev">
            <div
              className="flex items-center gap-2 whitespace-nowrap rounded-full border bg-white/90 px-3.5 py-2 text-xs font-bold text-[#17233a] shadow-[0_14px_36px_rgba(23,35,58,.16)] backdrop-blur sm:text-sm"
              style={{ borderColor: `${node.color}55` }}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: node.color }}>
                <node.icon className="h-3.5 w-3.5" />
              </span>
              {node.label}
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <span className="animate-ring-pulse absolute inset-0 rounded-full border-2 border-[#e4ad1a]" />
      <span className="animate-ring-pulse absolute inset-0 rounded-full border-2 border-[#872d31]/60 [animation-delay:1.4s]" />
      <div className="animate-bob relative grid h-28 w-28 place-items-center rounded-full border border-[#17233a]/10 bg-white shadow-[0_24px_60px_rgba(135,45,49,.22)] sm:h-32 sm:w-32">
        <img src={logoWisa} alt="" className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
      </div>
    </div>
  </div>
);

export default OrbitHero;
