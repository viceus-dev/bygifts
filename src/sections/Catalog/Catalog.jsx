import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, products } from "../../data/products";
import { COUPON } from "../../data/store";
import useStoredState from "../../hooks/useStoredState";
import Icon from "../../components/Icon";
import BottomNav from "./BottomNav";
import FeaturedProduct from "./FeaturedProduct";
import ProductCard from "./ProductCard";

const CartDrawer = lazy(() => import("./CartDrawer"));
const ProductDetails = lazy(() => import("./ProductDetails"));

// busca sem diferenciar acentos: "ima" encontra "Ímã"
const normalize = (text) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const easeExpo = [0.22, 1, 0.36, 1];

export default function Catalog({
  category,
  onSelectCategory,
  cart,
  cartOpen,
  checkoutForm,
  onCheckoutFormChange,
  onOpenCart,
  onCloseCart,
}) {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useStoredState("biagifts:favorites", []);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [couponActive, setCouponActive] = useState(false);
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -35% 0px",
    });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const activeProducts = products.filter((p) => p.active !== false);

  const list = activeProducts.filter(
    (p) =>
      (category === "todos" || p.category === category) &&
      (!favoritesOnly || favorites.includes(p.id)) &&
      normalize(`${p.name} ${p.subtitle}`).includes(normalize(query.trim()))
  );

  const browsing = category === "todos" && !favoritesOnly && !query.trim();
  const featured = browsing ? activeProducts.find((p) => p.featured) : null;
  const grid = list.filter((p) => p !== featured);

  const toggleFavorite = (id) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const showAll = () => {
    setQuery("");
    setFavoritesOnly(false);
    onSelectCategory("todos");
  };

  return (
    <section
      id="todos"
      ref={sectionRef}
      aria-label="Catálogo"
      className="w-full scroll-mt-20 overflow-x-clip bg-brand-canvas px-5 pb-28 pt-10 sm:px-8 lg:px-12 lg:pb-20"
    >
      {/* âncoras para os links do cabeçalho */}
      {["personalizados", "fotos", "brindes"].map((id) => (
        <span key={id} id={id} className="block scroll-mt-20" />
      ))}

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: easeExpo }}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-serif text-sm italic text-brand-accent">Nossa coleção</p>
            <h2 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-brand-primary sm:text-4xl lg:text-5xl">
              Escolha seu mimo
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex flex-1 items-center gap-3 rounded-full bg-brand-surface px-5 py-3.5 text-brand-muted shadow-sm transition focus-within:ring-2 focus-within:ring-brand-primary/25 lg:w-80">
              <Icon name="search" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar produto..."
                aria-label="Buscar produtos"
                className="min-w-0 flex-1 bg-transparent text-sm text-brand-ink outline-none"
              />
            </label>
            <motion.button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              aria-pressed={favoritesOnly}
              aria-label={`Filtrar favoritos (${favorites.length} salvos)`}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              className={`relative hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-sm transition-colors lg:flex ${
                favoritesOnly
                  ? "bg-brand-primary text-brand-surface"
                  : "bg-brand-surface text-brand-primary hover:bg-brand-cream"
              }`}
            >
              <Icon name="heart" filled={favoritesOnly} />
              <AnimatePresence>
                {favorites.length > 0 && (
                  <motion.span
                    key={favorites.length}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-accent px-1 text-[11px] font-bold text-brand-surface"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const isSelected = category === c.id;
              return (
                <motion.button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCategory(c.id)}
                  aria-pressed={isSelected}
                  whileTap={{ scale: 0.96 }}
                  className={`relative shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "text-brand-surface"
                      : "bg-brand-surface/75 text-brand-ink hover:bg-brand-surface"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="catalog-category-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-primary shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{c.label}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.button
            type="button"
            onClick={() => setCouponActive((v) => !v)}
            aria-pressed={couponActive}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition-colors lg:self-auto ${
              couponActive
                ? "border-brand-accent bg-brand-accent text-brand-surface shadow-sm"
                : "border-brand-primary/20 bg-brand-surface/80 text-brand-primary hover:bg-brand-surface"
            }`}
          >
            <Icon name={couponActive ? "check" : "bag"} className="h-3.5 w-3.5" />
            <span>
              {couponActive
                ? `Cupom ${COUPON.code} ativo (-5%)`
                : `Ativar cupom ${COUPON.code} (-5%)`}
            </span>
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {featured && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.4, ease: easeExpo }}
              className="mt-6"
            >
              <FeaturedProduct
                product={featured}
                couponActive={couponActive}
                favorite={favorites.includes(featured.id)}
                onToggleFavorite={() => toggleFavorite(featured.id)}
                onOpen={() => setSelected(featured)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-brand-ink">
            {favoritesOnly ? "Seus favoritos" : browsing ? "Todos os produtos" : "Resultados"}
          </h3>
          {(category !== "todos" || favoritesOnly || query.trim()) && (
            <motion.button
              type="button"
              onClick={showAll}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer text-xs font-semibold text-brand-primary transition-colors hover:text-brand-accent"
            >
              Ver tudo
            </motion.button>
          )}
        </div>

        {grid.length === 0 ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-14 text-center text-sm text-brand-muted"
          >
            {favoritesOnly
              ? "Nenhum favorito aqui ainda. Toque no coração de um produto."
              : "Nenhum produto encontrado."}
          </motion.p>
        ) : (
          <motion.ul layout className="relative mt-3 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {grid.map((p, index) => (
                <ProductCard
                  key={p.id}
                  index={index}
                  product={p}
                  couponActive={couponActive}
                  favorite={favorites.includes(p.id)}
                  onToggleFavorite={() => toggleFavorite(p.id)}
                  onOpen={() => setSelected(p)}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>

      <BottomNav
        visible={visible}
        favoritesCount={favorites.length}
        favoritesOnly={favoritesOnly}
        cartCount={cart.count}
        onHome={() => {
          showAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onFavorites={() => {
          setFavoritesOnly((v) => !v);
          sectionRef.current.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenCart={onOpenCart}
      />

      {selected && (
        <Suspense fallback={null}>
          <ProductDetails
            key={selected.id}
            product={selected}
            couponActive={couponActive}
            onToggleCoupon={() => setCouponActive((v) => !v)}
            favorite={favorites.includes(selected.id)}
            onToggleFavorite={() => toggleFavorite(selected.id)}
            onAddToCart={() => {
              cart.add(selected.id, selected.sizes?.[0]?.id);
              setSelected(null);
              requestAnimationFrame(() => onOpenCart());
            }}
            onClose={() => setSelected(null)}
          />
        </Suspense>
      )}

      <AnimatePresence>
        {cart.count > 0 && !cartOpen && (
          <motion.button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho"
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.85 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="fixed bottom-20 right-4 z-30 flex cursor-pointer items-center gap-2 rounded-full bg-brand-primary px-4 py-3 text-sm font-semibold text-brand-surface shadow-lg transition-colors hover:bg-brand-primary-hover lg:bottom-6 lg:right-6"
          >
            <Icon name="bag" className="h-5 w-5" />
            <span>Carrinho ({cart.count})</span>
          </motion.button>
        )}
      </AnimatePresence>

      {cartOpen && (
        <Suspense fallback={null}>
          <CartDrawer
            cart={cart}
            coupon={couponActive ? COUPON.code : ""}
            onApplyCoupon={(c) => setCouponActive(Boolean(c))}
            checkoutForm={checkoutForm}
            onCheckoutFormChange={onCheckoutFormChange}
            onClose={onCloseCart}
          />
        </Suspense>
      )}
    </section>
  );
}
