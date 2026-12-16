import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { whatsappLink } from "../../data/store";

const highlights = [
  {
    text: "Ímãs, brindes e templates feitos sob medida",
    icon: "M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7ZM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z",
  },
  {
    text: "Artes revisadas com carinho antes de produzir",
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8.5 12.2l2.5 2.5 4.5-5",
  },
  {
    text: "Suporte direto pelo nosso WhatsApp",
    icon: "M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5Z",
  },
  {
    text: "Tudo pensado com amor e carinho para você",
    icon: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z",
  },
];

const easeExpo = [0.22, 1, 0.36, 1];

export default function TransitionCta({
  catalogHref = "#todos",
  couponCode = "BIA5",
  whatsappUrl = whatsappLink("Olá! Vim pelo site da By Gifts da Bia"),
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  const [inView, setInView] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    );
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    if (inView) return;
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(couponCode);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard indisponível: ignora */
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Sobre a By Gifts da Bia"
      className="relative z-20 -mt-0 overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.5rem] w-full bg-brand-canvas text-brand-ink px-5 sm:px-8 lg:px-12 pt-16 pb-14 sm:pt-24 sm:pb-20"
    >
      {/* Brilho decorativo que respira ao fundo */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-magenta/15 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.55, ease: easeExpo }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-cream/70 px-3.5 py-1.5 font-sans text-xs font-medium text-brand-primary">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-60 animate-ping motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-accent" />
            </span>
            Feito com carinho, do seu jeito
          </span>
        </motion.div>

        {/* Título: cada linha sobe de dentro de uma máscara */}
        <h2 className="mt-6 max-w-3xl font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-brand-primary">
          <span className="block overflow-hidden pb-[0.12em]">
            <motion.span
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: 0.85, delay: 0.08, ease: easeExpo }}
              className="block"
            >
              Suas lembranças,
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <motion.span
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: 0.85, delay: 0.2, ease: easeExpo }}
              className="block font-normal italic text-brand-accent"
            >
              do seu jeito
            </motion.span>
          </span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.65, delay: 0.28, ease: easeExpo }}
          className="mt-6 max-w-xl font-sans text-base sm:text-lg leading-relaxed text-brand-muted"
        >
          Calendários magnéticos, ímãs personalizados e brindes afetivos para
          surpreender quem você gosta. Aqui, cada detalhe seu vira uma memória
          especial.
        </motion.p>

        {/* Highlights: entrada em cascata + hover com física de mola */}
        <ul className="mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ text, icon }, i) => (
            <motion.li
              key={text}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={
                inView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              transition={{ duration: 0.55, delay: 0.25 + i * 0.09, ease: easeExpo }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className="group h-full flex flex-col items-center gap-3 rounded-2xl border border-brand-primary/10 bg-brand-cream/60 px-5 py-6 text-center transition-colors duration-300 hover:bg-brand-cream hover:shadow-lg hover:shadow-brand-primary/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-magenta/20 text-brand-primary transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-brand-magenta/30 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path d={icon} className="stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="max-w-[200px] font-sans text-sm leading-snug text-brand-ink">
                  {text}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.45, ease: easeExpo }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href={catalogHref}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-3.5 font-sans text-sm font-semibold text-brand-surface transition-[color,background-color,box-shadow] duration-200 hover:bg-brand-primary-hover hover:shadow-lg hover:shadow-brand-primary/25 motion-reduce:transition-none"
          >
            Explorar o catálogo
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              aria-hidden="true"
            >
              <path d="M12 5v14M6 13l6 6 6-6" className="stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center rounded-full border border-brand-primary/25 bg-brand-surface/60 px-6 py-3.5 font-sans text-sm font-semibold text-brand-primary transition-[color,background-color,border-color] duration-200 hover:bg-brand-surface hover:border-brand-primary/50 motion-reduce:transition-none"
          >
            Falar com a Bia
          </motion.a>
        </motion.div>

        {/* Cupom */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, delay: 0.55, ease: easeExpo }}
        >
          <motion.button
            type="button"
            onClick={copyCoupon}
            aria-label={`Copiar cupom ${couponCode}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className={`mt-6 inline-flex items-center gap-2 rounded-full border border-dashed px-4 py-2 font-sans text-xs text-brand-muted transition-colors duration-300 cursor-pointer ${
              copied
                ? "border-brand-accent bg-brand-accent/10"
                : "border-brand-accent/55 hover:border-brand-accent"
            }`}
          >
            Cupom
            <span className="font-mono text-xs font-bold text-brand-primary">
              {couponCode}
            </span>
            · até 5% OFF
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.16 }}
                className="font-semibold text-brand-accent"
                aria-live="polite"
              >
                {copied ? "✓ Copiado!" : "Copiar"}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
