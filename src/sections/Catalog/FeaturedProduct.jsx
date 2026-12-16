import { AnimatePresence, motion } from "motion/react";
import { COUPON, discountedPrice, formatPrice } from "../../data/store";
import FavoriteButton from "./FavoriteButton";
import ProductImage from "./ProductImage";

export default function FeaturedProduct({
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
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative rounded-[2rem] bg-brand-surface p-2.5 shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-brand-primary/15"
    >
      <motion.button
        type="button"
        onClick={onOpen}
        whileTap={{ scale: 0.99 }}
        className="block w-full cursor-pointer text-left"
      >
        <div className="relative overflow-hidden rounded-3xl">
          <ProductImage
            product={product}
            className="h-52 w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-72 lg:h-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
        <span className="flex flex-wrap items-end justify-between gap-4 px-3 pb-2 pt-3">
          <span>
            <span className="flex flex-wrap items-center gap-2 text-xs text-brand-muted">
              <span>Destaque · {product.subtitle}</span>
              {hasDiscount && (
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold transition-colors ${
                    showDiscount
                      ? "bg-brand-accent text-brand-surface"
                      : "bg-brand-accent/10 text-brand-accent"
                  }`}
                >
                  5% OFF com {COUPON.code}
                </span>
              )}
            </span>
            <span className="mt-1 block font-serif text-xl font-bold text-brand-primary sm:text-2xl">
              {product.name}
            </span>
          </span>
          <span className="text-right">
            {showDiscount ? (
              <span className="block text-xs text-brand-muted line-through">
                {formatPrice(product.price)}
              </span>
            ) : (
              <span className="block text-xs text-brand-muted">Pedido via WhatsApp</span>
            )}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={finalPrice}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="block whitespace-nowrap font-display text-xl font-extrabold text-brand-ink sm:text-2xl"
              >
                {formatPrice(finalPrice)}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
      </motion.button>
      <FavoriteButton
        active={favorite}
        onToggle={onToggleFavorite}
        name={product.name}
        className="absolute right-5 top-5"
      />
    </motion.article>
  );
}
