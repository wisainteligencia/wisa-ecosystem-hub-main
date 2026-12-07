import { motion, useScroll, useTransform } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { useRef } from "react";

type Step = { number: string; title: string; text: string; icon: LucideIcon };

const MethodTimeline = ({ steps }: { steps: Step[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scaleY = scaleX;

  return (
    <div ref={ref} className="relative mt-20">
      <div className="absolute left-[27px] top-0 hidden h-full w-px bg-white/10 max-lg:block" aria-hidden="true">
        <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-[#e4ad1a] to-[#872d31]" />
      </div>
      <div className="absolute left-[4%] right-[4%] top-7 hidden h-px bg-white/10 lg:block" aria-hidden="true">
        <motion.div style={{ scaleX }} className="h-full w-full origin-left bg-gradient-to-r from-[#e4ad1a] via-[#f3c340] to-[#872d31] shadow-[0_0_18px_rgba(243,195,64,.8)]" />
      </div>

      <ol className="grid gap-10 lg:grid-cols-6 lg:gap-4">
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.09 }}
            className="relative pl-20 lg:pl-0"
          >
            <motion.span
              initial={{ scale: 0.6 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 220, damping: 14, delay: index * 0.09 }}
              className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full border border-[#e4ad1a]/70 bg-[#0b1429] text-[#f3c340] shadow-[0_0_28px_rgba(228,173,26,.35)] lg:relative lg:mx-auto"
            >
              <step.icon className="h-6 w-6" />
            </motion.span>
            <div className="group mt-0 rounded-2xl border border-white/10 bg-white/[.04] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e4ad1a]/50 hover:bg-white/[.08] lg:mt-6 lg:min-h-64">
              <span className="font-display text-sm font-bold tracking-widest text-[#e4ad1a]">{step.number}</span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{step.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
};

export default MethodTimeline;
