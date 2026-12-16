import { motion } from "motion/react";

export default function Navbar({
  items = [],
  activeCategory = "todos",
  onSelect,
  mobile = false,
}) {
  if (mobile) {
    return (
      <nav aria-label="Categorias da loja" className="flex flex-col gap-1.5">
        {items.map((item, i) => {
          const isActive = activeCategory === item.id;
          return (
            <motion.a
              key={item.id}
              href={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect?.(item.id)}
              className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-surface/15 text-brand-surface font-semibold"
                  : "text-brand-surface/80 hover:text-brand-surface hover:bg-brand-surface/10"
              }`}
            >
              {item.label}
            </motion.a>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Categorias da loja" className="flex items-center gap-7">
      {items.map((item) => {
        const isActive = activeCategory === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => onSelect?.(item.id)}
            className={`relative py-1 text-sm font-medium transition whitespace-nowrap ${
              isActive
                ? "text-brand-surface"
                : "text-brand-surface/85 hover:text-brand-surface"
            }`}
          >
            {item.label}
            {isActive && (
              <motion.span
                layoutId="navbar-active-underline"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-magenta"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}
