import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CALENDAR_URL } from "@/lib/site";

type Props = { eyebrow: string; title: string; text: string; whatsapp: string };

const CtaBand = ({ eyebrow, title, text, whatsapp }: Props) => (
  <section className="px-5 pb-24 lg:px-8 lg:pb-32">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#e4ad1a] px-6 py-14 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16"
    >
      <div className="animate-drift absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/30 blur-3xl" aria-hidden="true" />
      <div className="animate-drift-slow absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#872d31]/25 blur-3xl" aria-hidden="true" />
      <div className="dot-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#17233a]/65">{eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.035em] sm:text-5xl">{title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#17233a]/70">{text}</p>
      </div>
      <div className="relative mt-8 flex shrink-0 flex-col gap-3 lg:mt-0">
        <a className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#17233a] px-7 py-4 font-bold text-white transition-transform hover:-translate-y-0.5" href={CALENDAR_URL} target="_blank" rel="noreferrer">
          Agendar uma conversa <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#17233a]/20 px-7 py-4 font-bold text-[#17233a] transition-colors hover:bg-white/30" href={whatsapp} target="_blank" rel="noreferrer">
          <MessageCircle className="h-4 w-4" /> Falar pelo WhatsApp
        </a>
      </div>
    </motion.div>
  </section>
);

export default CtaBand;
