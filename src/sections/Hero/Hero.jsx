import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import calendarioMagneticoImg from "../../assets/images/calendario-magnetico-2027.webp";
import { whatsappLink } from "../../data/store";

const easeExpo = [0.22, 1, 0.36, 1];

export default function Hero({
  showcaseImage = calendarioMagneticoImg,
  couponCode = "BIA5",
  collectionHref = "#todos",
  whatsappUrl = whatsappLink("Olá! Quero usar o cupom BIA5 de até 5% OFF no meu primeiro pedido"),
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopyCoupon = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(couponCode);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = couponCode;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Destaque da loja"
      className="relative -mt-20 w-full min-h-screen flex flex-col justify-between overflow-hidden bg-brand-primary text-brand-surface"
    >
      {/* Imagem full-bleed ocupando 100% da largura e altura da tela */}
      {showcaseImage && (
        <motion.img
          src={showcaseImage}
          alt="Calendário Magnético 2027 personalizado da By Gifts da Bia"
          fetchPriority="high"
          decoding="async"
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: easeExpo }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Camadas de contraste para manter todas as zonas legíveis */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-primary/55 to-brand-ink/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-transparent to-brand-ink/45"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-brand-magenta/20 blur-3xl"
      />

      {/* Espaço reservado para o Header flutuante no topo */}
      <div className="h-24 shrink-0" aria-hidden="true" />

      {/* Camada principal sobreposta */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 my-auto py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Esquerda: Título maior, parágrafo acolhedor e botões */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 text-left">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeExpo }}
            className="font-serif italic text-base sm:text-lg text-brand-cream/90 tracking-wide"
          >
            By Gifts da Bia · 1º pedido com até 5% OFF
          </motion.p>

          {/* Título: cada linha sobe de dentro de uma máscara */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.02] tracking-[-0.03em] text-brand-surface">
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.1, ease: easeExpo }}
                className="block"
              >
                Guarde suas lembranças
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.22, ease: easeExpo }}
                className="block"
              >
                com{" "}
                <span className="font-normal italic text-brand-magenta">
                  mais amor
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: easeExpo }}
            className="font-sans text-base sm:text-lg leading-relaxed text-brand-cream/95 max-w-lg"
          >
            Ímãs personalizados, brindes e templates feitos com carinho para que você possa aproveitar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: easeExpo }}
            className="pt-2 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href={collectionHref}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-center rounded-full bg-brand-surface hover:bg-brand-cream text-brand-primary font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider px-7 py-3.5 shadow-md transition-colors"
            >
              Ver Coleção
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyCoupon}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-cream/15 hover:bg-brand-cream/25 text-brand-surface border border-brand-surface/35 font-sans text-xs sm:text-sm font-semibold px-5 py-3.5 transition-colors cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "copied" : "default"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {copied ? "Cupom copiado!" : `Usar cupom ${couponCode}`}
                </motion.span>
              </AnimatePresence>
              <span className="rounded-full bg-brand-magenta/25 text-brand-surface px-2.5 py-0.5 font-mono text-xs font-bold">
                {couponCode}
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Rodapé da Hero — editorial, direto sobre a foto */}
      <div className="relative z-10 w-full bg-gradient-to-t from-brand-ink/55 via-brand-ink/20 to-transparent pt-20">
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 pb-6 sm:pb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between text-brand-surface">

          {/* Esquerda: destaques soltos, estilo "ratings" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: easeExpo }}
            className="flex items-center gap-5 sm:gap-8"
          >
            <div className="flex items-center gap-3">
              <motion.svg
                whileHover={{ rotate: -6, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                viewBox="0 0 24 24"
                fill="none"
                className="w-7 h-7 shrink-0 text-brand-surface"
                aria-hidden="true"
              >
                <rect x="3.5" y="4.5" width="17" height="16" rx="3" className="stroke-current" strokeWidth="1.5" />
                <path d="M8 2.5v4M16 2.5v4M3.5 9.5h17" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8.5" cy="13.5" r="1.1" className="fill-brand-magenta" />
                <circle cx="12" cy="13.5" r="1.1" className="fill-current" />
                <circle cx="15.5" cy="13.5" r="1.1" className="fill-current" />
              </motion.svg>
              <div className="leading-tight">
                <p className="font-display text-lg sm:text-xl font-bold tracking-tight">
                  12 Ímãs · 2027
                </p>
                <p className="font-sans text-xs text-brand-surface/80">
                  Um mês por foto na geladeira
                </p>
              </div>
            </div>

            <span className="hidden sm:block h-9 w-px bg-brand-surface/25" aria-hidden="true" />

            <div className="leading-tight">
              <p className="font-display text-lg sm:text-xl font-bold tracking-tight">
                Até <span className="text-brand-magenta">5% OFF</span>
              </p>
              <p className="font-sans text-xs text-brand-surface/80">
                Válido no seu primeiro pedido
              </p>
            </div>
          </motion.div>

          {/* Direita: card de vidro com assinatura + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.58, ease: easeExpo }}
            className="flex items-center justify-between lg:justify-end gap-4 sm:gap-6 rounded-2xl bg-brand-surface/15 border border-brand-surface/25 backdrop-blur-xl px-5 py-3.5"
          >
            <div className="leading-tight">
              <p className="font-serif text-base sm:text-lg font-bold">
                By Gifts <span className="text-brand-magenta font-normal italic">da Bia</span>
              </p>
              <p className="font-sans text-xs text-brand-surface/80">
                Ímãs, brindes &amp; templates afetivos
              </p>
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-surface hover:bg-brand-cream text-brand-primary font-sans text-sm font-semibold px-5 py-2.5 transition-colors whitespace-nowrap"
            >
              Garantir desconto
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" className="stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
