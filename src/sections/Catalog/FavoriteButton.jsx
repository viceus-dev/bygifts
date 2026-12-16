import { motion } from "motion/react";
import Icon from "../../components/Icon";

export default function FavoriteButton({ active, onToggle, name, className = "" }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={`${active ? "Remover dos" : "Salvar nos"} favoritos: ${name}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.85 }}
      className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-surface shadow-sm transition-colors ${
        active ? "text-brand-accent" : "text-brand-primary/60 hover:text-brand-accent"
      } ${className}`}
    >
      <motion.span
        animate={active ? { scale: [1, 1.35, 0.92, 1] } : { scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="inline-flex"
      >
        <Icon name="heart" filled={active} />
      </motion.span>
    </motion.button>
  );
}
