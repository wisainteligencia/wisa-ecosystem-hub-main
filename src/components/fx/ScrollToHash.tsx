import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Leva ao topo ao trocar de página e rola até a seção quando o endereço traz #âncora (ex.: /#metodologia).
const ScrollToHash = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0 });
      const t = window.setTimeout(() => window.scrollTo({ top: 0, left: 0 }), 120);
      return () => window.clearTimeout(t);
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer: number | undefined;
    const go = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else if (tries++ < 30) timer = window.setTimeout(go, 60);
    };
    go();
    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToHash;
