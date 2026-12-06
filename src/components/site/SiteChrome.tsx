import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import ScrollProgress from "@/components/fx/ScrollProgress";
import { WHATSAPP_HOME } from "@/lib/site";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

type Props = { children: ReactNode; active?: string; whatsapp?: string; footer?: boolean };

const SiteChrome = ({ children, active, whatsapp = WHATSAPP_HOME, footer = true }: Props) => (
  <div className="min-h-screen bg-[#f7f3ec] text-[#17233a]">
    <ScrollProgress />
    <SiteHeader active={active} whatsapp={whatsapp} />
    {children}
    {footer && <SiteFooter />}
    <a
      href={whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a WiSa pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#872d31] text-white shadow-[0_14px_40px_rgba(135,45,49,.4)] transition-transform hover:-translate-y-1"
    >
      <span className="animate-ring-pulse absolute inset-0 rounded-full border-2 border-[#872d31]" aria-hidden="true" />
      <MessageCircle className="h-6 w-6" />
    </a>
  </div>
);

export default SiteChrome;
