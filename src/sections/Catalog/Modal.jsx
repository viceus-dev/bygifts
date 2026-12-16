import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "../../components/Icon";

// Tela cheia no celular; painel no computador. <dialog> cuida de foco e da tecla Esc.
export default function Modal({ title, onClose, action, children, footer, variant = "center" }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const isDrawer = variant === "drawer";
  const position = isDrawer
    ? "sm:ml-auto sm:mr-0 sm:w-[440px]"
    : "sm:m-auto sm:h-[min(46rem,92dvh)] sm:w-[440px] sm:rounded-[2rem]";

  const panelInitial = isDrawer
    ? { opacity: 0, x: 48 }
    : { opacity: 0, y: 20, scale: 0.96 };

  const panelAnimate = isDrawer
    ? { opacity: 1, x: 0 }
    : { opacity: 1, y: 0, scale: 1 };

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-brand-canvas p-0 text-brand-ink backdrop:bg-brand-ink/60 backdrop:backdrop-blur-sm ${position}`}
    >
      <motion.div
        initial={panelInitial}
        animate={panelAnimate}
        transition={{ type: "spring", stiffness: 360, damping: 32 }}
        className="flex h-full flex-col"
      >
        <header className="flex shrink-0 items-center justify-between px-5 py-4">
          <motion.button
            type="button"
            onClick={onClose}
            aria-label="Voltar"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-brand-surface text-brand-primary shadow-sm"
          >
            <Icon name="back" />
          </motion.button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="font-serif text-xl font-bold tracking-tight text-brand-primary"
            >
              {title}
            </motion.h2>
          </AnimatePresence>
          <div className="flex h-10 w-10 items-center justify-center">{action}</div>
        </header>
        <div className="flex-1 overflow-y-auto px-5 pb-5">{children}</div>
        {footer && <div className="shrink-0 px-5 pb-5 pt-2">{footer}</div>}
      </motion.div>
    </dialog>
  );
}
