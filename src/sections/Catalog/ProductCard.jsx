import { AnimatePresence, motion } from "motion/react";
import { COUPON, discountedPrice, formatPrice } from "../../data/store";
import Icon from "../../components/Icon";
import FavoriteButton from "./FavoriteButton";
import ProductImage from "./ProductImage";

export default function ProductCard({
  index = 0,
  product,
  couponActive = false,
  favorite,
  onToggleFavorite,
  onOpen,
}) {
  const hasDiscount = Boolean(product.hasDiscount);
  const showDiscount = couponActive && hasDiscount;
  const finalPrice = showDiscount ? discountedPrice(product.price) : product.price;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{
        opacity: { duration: 0.28, delay: Math.min(index * 0.05, 0.25) },
        y: { type: "spring", stiffness: 280, damping: 24, delay: Math.min(index * 0.05, 0.25) },
        scale: { type: "spring", stiffness: 300, damping: 24, delay: Math.min(index * 0.05, 0.25) },
        layout: { type: "spring", stiffness: 320, damping: 28 },
      }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-3xl bg-brand-surface p-2 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-primary/15"
    >
      <motion.button
        type="button"
        onClick={onOpen}
        whileTap={{ scale: 0.98 }}
        className="flex flex-1 cursor-pointer flex-col text-left"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <ProductImage
            product={product}
            className="aspect-square w-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
        {product.purchaseUrl ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 px-1">
            <span className="rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
              Produto Kiwify · Sem desconto
            </span>
          </div>
        ) : hasDiscount ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 px-1">
            <motion.span
              animate={showDiscount ? { scale: [1, 1.06, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                showDiscount
                  ? "bg-brand-accent text-brand-surface"
                  : "bg-brand-accent/10 text-brand-accent"
              }`}
            >
              5% OFF · {COUPON.code}
            </motion.span>
          </div>
        ) : null}
        <span
          className={`${hasDiscount || product.purchaseUrl ? "mt-1.5" : "mt-3"} px-1 text-sm font-semibold leading-snug text-brand-ink`}
        >
          {product.name}
        </span>
        <span className="px-1 text-xs text-brand-muted">{product.subtitle}</span>
      </motion.button>

      <FavoriteButton
        active={favorite}
        onToggle={onToggleFavorite}
        name={product.name}
        className="absolute right-4 top-4"
      />

      <div className="mt-3 flex items-center justify-between gap-2 pl-1">
        <div>
          {showDiscount && (
            <span className="block text-[11px] text-brand-muted line-through">
              {formatPrice(product.price)}
            </span>
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={finalPrice}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="block font-display text-sm font-bold text-brand-primary sm:text-base"
            >
              {formatPrice(finalPrice)}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.button
          type="button"
          onClick={onOpen}
          aria-label={`Ver detalhes e comprar ${product.name}`}
          whileHover={{ scale: 1.12, rotate: -8 }}
          whileTap={{ scale: 0.86 }}
          transition={{ type: "spring", stiffness: 450, damping: 20 }}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-primary text-brand-surface shadow-sm transition-colors hover:bg-brand-primary-hover"
        >
          <Icon name="arrowRight" />
        </motion.button>
      </div>
    </motion.li>
  );
}
