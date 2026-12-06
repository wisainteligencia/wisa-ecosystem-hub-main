import { Sparkles } from "lucide-react";

const Marquee = ({ items }: { items: string[] }) => (
  <div className="relative overflow-hidden bg-[#17233a] py-5" aria-hidden="true">
    <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
      {[...items, ...items].map((item, index) => (
        <span key={index} className="flex items-center gap-10 font-display text-lg font-semibold tracking-tight text-white/85 sm:text-xl">
          {item}
          <Sparkles className="h-4 w-4 text-[#e4ad1a]" />
        </span>
      ))}
    </div>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#17233a] to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#17233a] to-transparent" />
  </div>
);

export default Marquee;
