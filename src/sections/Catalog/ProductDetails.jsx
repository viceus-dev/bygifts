import { AnimatePresence, motion } from "motion/react";
import { COUPON, discountedPrice, formatPrice, whatsappLink } from "../../data/store";
import Icon from "../../components/Icon";
import FavoriteButton from "./FavoriteButton";
import Modal from "./Modal";
import ProductImage from "./ProductImage";

export default function ProductDetails({
  product,
  couponActive = false,
  onToggleCoupon,
  favorite,
  onToggleFavorite,
  onAddToCart,
  onClose,
}) {
  const hasDiscount = Boolean(product.hasDiscount);
  const showDiscount = couponActive && hasDiscount;
  const finalPrice = showDiscount ? discountedPrice(product.price) : product.price;

  const whatsappDoubtUrl = whatsappLink(
    `Olá! Tenho uma dúvida sobre "${product.name}" da By Gifts da Bia.`
  );

  return (
    <Modal
      title="Detalhes"
      onClose={onClose}
      action={<FavoriteButton active={favorite} onToggle={onToggleFavorite} name={product.name} />}
      footer={
        <div className="space-y-2">
          <div className="grid grid-cols-[1fr_auto] gap-3">
            {product.purchaseUrl ? (
              <motion.a
                href={product.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-brand-surface transition-colors hover:bg-brand-primary-hover"
              >
                <span>Comprar agora</span>
                <Icon name="arrowRight" className="h-4 w-4" />
              </motion.a>
            ) : (
              <motion.button
                type="button"
                onClick={onAddToCart}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-brand-surface transition-colors hover:bg-brand-primary-hover"
              >
                <span>Adicionar ao carrinho</span>
                <Icon name="bag" className="h-4 w-4" />
              </motion.button>
            )}
            <motion.a
              href={whatsappDoubtUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center rounded-full border border-brand-primary/20 bg-brand-surface px-5 py-3.5 text-sm font-semibold text-brand-primary shadow-sm transition-colors hover:bg-brand-cream"
            >
              Dúvidas
            </motion.a>
          </div>
          <p className="text-center text-xs text-brand-muted">
            {product.purchaseUrl
              ? "Você será direcionado ao checkout seguro da Kiwify para uma compra única."
              : "Adicione ao carrinho para calcular o frete e finalizar pelo WhatsApp."}
          </p>
        </div>
      }
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <ProductImage product={product} className="aspect-square w-full rounded-[2rem] sm:aspect-[4/3]" />
      </motion.div>

      <h3 className="mt-5 font-serif text-lg sm:text-xl font-bold text-brand-ink">{product.name}</h3>
      <p className="text-sm text-brand-muted">{product.subtitle}</p>

      <div className="mt-3 flex items-baseline gap-2.5" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={finalPrice}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="font-display text-xl font-extrabold text-brand-primary"
          >
            {formatPrice(finalPrice)}
          </motion.p>
        </AnimatePresence>
        {showDiscount && (
          <span className="text-xs text-brand-muted line-through">
            {formatPrice(product.price)}
          </span>
        )}
      </div>

      {hasDiscount ? (
        <motion.button
          type="button"
          onClick={onToggleCoupon}
          aria-pressed={showDiscount}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className={`mt-4 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
            showDiscount
              ? "border-brand-accent bg-brand-accent/10 text-brand-ink"
              : "border-brand-primary/15 bg-brand-surface text-brand-ink hover:bg-brand-cream"
          }`}
        >
          <span>
            <span className="block text-xs font-bold text-brand-primary">
              Cupom {COUPON.code} · 5% OFF no 1º pedido
            </span>
            <span className="block text-xs text-brand-muted">
              {showDiscount
                ? "Desconto aplicado no carrinho e checkout."
                : "Toque para aplicar 5% de desconto no carrinho."}
            </span>
          </span>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              showDiscount
                ? "bg-brand-accent text-brand-surface"
                : "bg-brand-canvas text-brand-primary"
            }`}
          >
            {showDiscount ? "Aplicado" : "Aplicar"}
          </span>
        </motion.button>
      ) : product.purchaseUrl ? (
        <p className="mt-4 rounded-2xl bg-brand-primary/5 px-4 py-2.5 text-xs font-medium text-brand-primary">
          Produto Kiwify · Compra única · Sem desconto
        </p>
      ) : (
        <p className="mt-4 rounded-2xl bg-brand-surface/70 px-4 py-2.5 text-xs text-brand-muted">
          Produto com valor promocional único (sem cupom adicional).
        </p>
      )}

      <h4 className="mt-5 text-sm font-semibold text-brand-ink">Descrição</h4>
      <p className="mt-1 text-sm leading-relaxed text-brand-muted">{product.description}</p>
    </Modal>
  );
}
