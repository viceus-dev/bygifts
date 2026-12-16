import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { whatsappLink } from "../../data/store";
import Icon from "../Icon";
import Navbar from "./Navbar";

export default function Header({
  activeCategory = "todos",
  onSelectCategory,
  cartCount = 0,
  onOpenCart,
  whatsappUrl = whatsappLink("Olá! Vim pelo site da By Gifts da Bia"),
  instagramUrl = "https://instagram.com/bygiftsdabia",
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "todos", label: "Todos", href: "#todos" },
    { id: "personalizados", label: "Personalizados", href: "#personalizados" },
    { id: "fotos", label: "Fotos & Polaroids", href: "#fotos" },
    { id: "brindes", label: "Kits & Brindes", href: "#brindes" },
  ];

  const handleSelect = (id) => {
    onSelectCategory?.(id);
    setMenuOpen(false);
  };

  // botão quadrado escuro translúcido (igual à referência)
  const squareBtn =
    "inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-ink/40 hover:bg-brand-ink/60 text-brand-surface transition-colors";

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-brand-ink/75 shadow-lg shadow-brand-ink/15 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-20 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8">
        {/* Esquerda: links */}
        <div className="hidden lg:block">
          <Navbar
            items={navItems}
            activeCategory={activeCategory}
            onSelect={handleSelect}
          />
        </div>

        {/* Mobile: botão de menu à esquerda */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setMenuOpen((p) => !p)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className={`${squareBtn} lg:hidden justify-self-start cursor-pointer`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
            <path
              d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"}
              className="stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>

        {/* Centro: logo grande */}
        <motion.a
          href="#"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleSelect("todos")}
          className="col-start-2 font-serif text-2xl sm:text-4xl font-bold tracking-tight text-brand-surface whitespace-nowrap text-center"
        >
          By Gifts{" "}
          <span className="text-brand-magenta font-normal italic">da Bia</span>
        </motion.a>

        {/* Direita */}
        <div className="flex items-center justify-end gap-2">
          <motion.a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram da By Gifts da Bia"
            whileHover={{ scale: 1.06, y: -1 }}
            whileTap={{ scale: 0.94 }}
            className={`${squareBtn} max-sm:hidden`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px]" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" className="stroke-current" strokeWidth="1.75" />
              <circle cx="12" cy="12" r="3.5" className="stroke-current" strokeWidth="1.75" />
              <circle cx="17.2" cy="6.8" r="1" className="fill-current" />
            </svg>
          </motion.a>

          <motion.a
            href="#personalizados"
            onClick={() => handleSelect("personalizados")}
            title="Cupom BIA5 · Até 5% OFF"
            aria-label="Cupom BIA5 de até 5% OFF"
            whileHover={{ scale: 1.06, y: -1 }}
            whileTap={{ scale: 0.94 }}
            className={`${squareBtn} max-sm:hidden w-auto px-3 font-mono text-xs font-bold`}
          >
            BIA5
          </motion.a>

          <motion.button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho (${cartCount} itens)`}
            whileHover={{ scale: 1.06, y: -1 }}
            whileTap={{ scale: 0.94 }}
            className={`${squareBtn} relative cursor-pointer`}
          >
            <Icon name="bag" className="h-[18px] w-[18px]" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 520, damping: 22 }}
                  className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-magenta px-1 text-[10px] font-bold text-brand-surface shadow"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-surface px-4 text-sm font-semibold text-brand-primary hover:bg-brand-cream transition-colors whitespace-nowrap"
          >
            <span>Suporte</span>
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
              <path
                d="M12 3a9 9 0 0 0-7.86 13.38L3 21l4.75-1.12A9 9 0 1 0 12 3Z"
                className="fill-brand-magenta/25 stroke-current"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-brand-surface/15"
          >
            <div className="px-5 py-4">
              <Navbar
                items={navItems}
                activeCategory={activeCategory}
                onSelect={handleSelect}
                mobile
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
