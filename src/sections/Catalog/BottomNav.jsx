import { AnimatePresence, motion } from "motion/react";
import Icon from "../../components/Icon";
import { whatsappLink } from "../../data/store";

// Barra inferior do celular, visível enquanto o catálogo está na tela
export default function BottomNav({
  visible,
  favoritesCount = 0,
  favoritesOnly,
  cartCount = 0,
  onHome,
  onFavorites,
  onOpenCart,
}) {
  const item = "flex flex-1 cursor-pointer flex-col items-center gap-1 py-1 text-[11px] font-medium";

  return (
    <motion.nav
      aria-label="Atalhos do catálogo"
      inert={!visible}
      initial={false}
      animate={{ y: visible ? 0 : 120 }}
      transition={{ type: "spring", stiffness: 360, damping: 32 }}
      className="fixed inset-x-0 bottom-0 z-30 flex items-end rounded-t-3xl bg-brand-surface px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_24px_rgba(71,20,122,0.15)] lg:hidden"
    >
      <motion.button
        type="button"
        onClick={onHome}
        whileTap={{ scale: 0.92 }}
        className={`${item} ${favoritesOnly ? "text-brand-muted" : "text-brand-primary"}`}
      >
        <Icon name="home" />
        Início
      </motion.button>
      <motion.button
        type="button"
        onClick={onFavorites}
        aria-pressed={favoritesOnly}
        whileTap={{ scale: 0.92 }}
        className={`${item} relative ${favoritesOnly ? "text-brand-primary" : "text-brand-muted"}`}
      >
        <span className="relative">
          <Icon name="heart" filled={favoritesOnly} />
          <AnimatePresence>
            {favoritesCount > 0 && (
              <motion.span
                key={favoritesCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 24 }}
                className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold text-brand-surface"
              >
                {favoritesCount}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        Favoritos
      </motion.button>
      <motion.button
        type="button"
        onClick={onOpenCart}
        whileTap={{ scale: 0.92 }}
        className={`${item} relative text-brand-muted`}
      >
        <span className="relative">
          <Icon name="bag" />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 24 }}
                className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-primary px-1 text-[10px] font-bold text-brand-surface"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        Carrinho
      </motion.button>
      <motion.a
        href={whatsappLink("Olá! Vim pelo site da By Gifts da Bia")}
        target="_blank"
        rel="noreferrer"
        whileTap={{ scale: 0.92 }}
        className={`${item} text-brand-muted`}
      >
        <Icon name="chat" />
        Suporte
      </motion.a>
    </motion.nav>
  );
}
