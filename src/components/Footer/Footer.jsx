import { motion } from "motion/react";
import { whatsappLink } from "../../data/store";

export default function Footer({
  onSelectCategory,
  whatsappUrl = whatsappLink("Olá! Vim pelo site da By Gifts da Bia"),
  instagramUrl = "https://instagram.com/bygiftsdabia",
}) {
  const year = new Date().getFullYear();

  const columns = [
    {
      title: "Loja",
      links: [
        { label: "Todos", href: "#todos", onClick: () => onSelectCategory?.("todos") },
        { label: "Personalizados", href: "#personalizados", onClick: () => onSelectCategory?.("personalizados") },
        { label: "Fotos & Polaroids", href: "#fotos", onClick: () => onSelectCategory?.("fotos") },
        { label: "Kits & Brindes", href: "#brindes", onClick: () => onSelectCategory?.("brindes") },
      ],
    },
    {
      title: "Atendimento",
      links: [
        { label: "WhatsApp", href: whatsappUrl, external: true },
        { label: "Instagram", href: instagramUrl, external: true },
        { label: "Cupom BIA5", href: "#personalizados", onClick: () => onSelectCategory?.("personalizados") },
      ],
    },
    {
      title: "Institucional",
      links: [
        { label: "Privacidade", href: "/privacidade" },
        { label: "Termos de uso", href: "/termos" },
        { label: "Trocas e prazos", href: "/trocas" },
      ],
    },
  ];

  return (
    <footer className="relative w-full bg-brand-canvas text-brand-ink">
      {/* ── Faixa de CTA com gradiente e dunas ── */}
      <section
        aria-label="Fale com a By Gifts da Bia"
        className="relative isolate overflow-hidden px-5 pt-24 pb-44 text-center sm:px-8 sm:pt-32 sm:pb-56"
      >
        {/* Gradiente base: nasce na cor da seção de cima e esquenta até o rosa */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-canvas via-brand-banner/80 to-brand-magenta/25"
        />
        {/* Manchas de luz desfocadas (dão o efeito "céu de pôr do sol") */}
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute left-1/2 top-4 -z-10 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-brand-banner blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -left-16 bottom-16 -z-10 h-56 w-72 rounded-full bg-brand-magenta/30 blur-3xl [animation-delay:1.5s]"
        />
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -right-10 bottom-24 -z-10 h-48 w-64 rounded-full bg-brand-primary/15 blur-3xl [animation-delay:3s]"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center"
        >
          <h2 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-brand-primary sm:text-4xl lg:text-5xl">
            By Buy e Bye,
            <span className="block font-normal italic text-brand-accent">volte sempre!</span>
          </h2>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href="#todos"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-3.5 font-sans text-sm font-semibold text-brand-surface transition-[color,background-color,box-shadow] duration-200 hover:bg-brand-primary-hover hover:shadow-lg hover:shadow-brand-primary/25 motion-reduce:transition-none"
            >
              Ir às compras
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" className="stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center rounded-full border border-brand-primary/25 bg-brand-surface/60 px-6 py-3.5 font-sans text-sm font-semibold text-brand-primary transition-[color,background-color,border-color] duration-200 hover:border-brand-primary/50 hover:bg-brand-surface motion-reduce:transition-none"
            >
              Falar no WhatsApp
            </motion.a>
          </div>
        </motion.div>

        {/* Dunas: 3 camadas, a da frente tem a cor exata do rodapé */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full sm:h-48"
        >
          <path
            d="M0,130 C240,50 480,50 720,100 C960,150 1200,140 1440,70 L1440,220 L0,220 Z"
            className="fill-brand-surface/35"
          />
          <path
            d="M0,165 C300,105 600,95 900,135 C1150,168 1300,158 1440,125 L1440,220 L0,220 Z"
            className="fill-brand-cream/70"
          />
          <path
            d="M0,200 C360,158 720,168 1080,194 C1260,205 1360,200 1440,190 L1440,220 L0,220 Z"
            className="fill-brand-canvas"
          />
        </motion.svg>
      </section>

      {/* ── Rodapé ── */}
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-12 pt-4 sm:px-8 lg:grid-cols-[1.2fr_2fr] lg:gap-8 lg:px-12">
        {/* Marca */}
        <div className="max-w-xs">
          <a href="#" className="font-serif text-xl font-bold tracking-tight text-brand-primary">
            By Gifts <span className="font-normal italic text-brand-accent">da Bia</span>
          </a>
          <p className="mt-3 font-sans text-xs leading-relaxed text-brand-muted">
            Ímãs, brindes e templates afetivos, feitos com carinho para suas
            lembranças.
          </p>
          <p className="mt-6 font-sans text-xs text-brand-muted">
            © {year} By Gifts da Bia. Todos os direitos reservados.
          </p>
        </div>

        {/* Colunas de links */}
        <nav
          aria-label="Rodapé"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:justify-items-end"
        >
          {columns.map((col) => (
            <div key={col.title} className="lg:min-w-[140px]">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-primary">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={l.onClick}
                      {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="font-sans text-sm font-medium text-brand-ink underline decoration-transparent decoration-1 underline-offset-4 transition hover:text-brand-primary hover:decoration-brand-accent"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
