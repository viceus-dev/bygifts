import { useState } from "react";
import { MotionConfig } from "motion/react";
import Header from "./components/Header/Header";
import Catalog from "./sections/Catalog/Catalog";
import Hero from "./sections/Hero/Hero";
import TransitionCta from "./sections/TransitionCta/TransitionCta";
import Footer from "./components/Footer/Footer";
import useCart from "./hooks/useCart";
import { INITIAL_CHECKOUT_FORM } from "./utils/shipping";

export default function App() {
  const [category, setCategory] = useState("todos");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState(INITIAL_CHECKOUT_FORM);
  const cart = useCart();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-brand-canvas text-brand-ink font-sans flex flex-col">
        <Header
          activeCategory={category}
          onSelectCategory={setCategory}
          cartCount={cart.count}
          onOpenCart={() => setCartOpen(true)}
        />
        <main className="flex-1 w-full">
          <Hero />
          <TransitionCta />
          <Catalog
            category={category}
            onSelectCategory={setCategory}
            cart={cart}
            cartOpen={cartOpen}
            checkoutForm={checkoutForm}
            onCheckoutFormChange={setCheckoutForm}
            onOpenCart={() => setCartOpen(true)}
            onCloseCart={() => setCartOpen(false)}
          />
        </main>
        <Footer onSelectCategory={setCategory} />
      </div>
    </MotionConfig>
  );
}
