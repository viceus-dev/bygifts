import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { COUPON, formatPrice, whatsappLink } from "../../data/store";
import Icon from "../../components/Icon";
import {
  calculateShippingOptions,
  isValidCpf,
} from "../../utils/shipping";
import CheckoutForm from "./CheckoutForm";
import Modal from "./Modal";
import ProductImage from "./ProductImage";

function buildWhatsappMessage({
  items,
  form,
  selectedShipping,
  paymentLabel,
  subtotal,
  discount,
  coupon,
  shippingCost,
  total,
}) {
  const addressLine = [
    `${form.street.trim()}, ${form.number.trim()}`,
    form.complement.trim() || null,
    form.neighborhood.trim(),
    `${form.city.trim()}/${form.state.trim().toUpperCase()}`,
    `CEP: ${form.cep}`,
  ]
    .filter(Boolean)
    .join(" - ");

  const shippingLabel = selectedShipping?.label ?? "";
  const shippingEstimate = selectedShipping?.estimate ?? "";

  return [
    "Olá! Quero fazer este pedido:",
    "",
    "*Itens:*",
    ...items.map(
      (i) =>
        `• ${i.quantity}x ${i.product.name}${i.size ? ` (${i.size.label})` : ""} - ${formatPrice(i.unitPrice * i.quantity)}`
    ),
    "",
    "*Dados do cliente:*",
    `Nome: ${form.name.trim()}`,
    `CPF: ${form.cpf}`,
    `Endereço: ${addressLine}`,
    "",
    "*Entrega e Pagamento:*",
    `Frete: ${shippingLabel} (${formatPrice(shippingCost)}) - ${shippingEstimate}`,
    `Forma de pagamento: ${paymentLabel}`,
    "",
    "*Resumo:*",
    `Subtotal: ${formatPrice(subtotal)}`,
    ...(coupon ? [`Cupom ${coupon} (1º pedido): -${formatPrice(discount)}`] : []),
    `Frete (${shippingLabel}): ${formatPrice(shippingCost)}`,
    `Total: ${formatPrice(total)}`,
  ].join("\n");
}

export default function CartDrawer({
  cart,
  coupon,
  onApplyCoupon,
  checkoutForm: form,
  onCheckoutFormChange: setForm,
  onClose,
}) {
  const [code, setCode] = useState(coupon);
  const [error, setError] = useState("");
  const [step, setStep] = useState("cart"); // "cart" | "checkout"
  const [checkoutError, setCheckoutError] = useState("");
  const [sent, setSent] = useState(false);

  const shippingOptions = useMemo(
    () =>
      calculateShippingOptions({
        cep: form.cep,
        state: form.state,
        city: form.city,
        weightGrams: cart.totalWeightGrams,
      }),
    [form.cep, form.state, form.city, cart.totalWeightGrams]
  );

  const selectedShipping = useMemo(
    () =>
      shippingOptions.find((opt) => opt.id === form.shippingId && opt.available) ?? null,
    [shippingOptions, form.shippingId]
  );

  const discount = coupon ? Math.round(cart.subtotal * COUPON.rate) : 0;
  const shippingCost = selectedShipping ? selectedShipping.price : 0;
  const total = cart.subtotal - discount + shippingCost;
  const paymentLabel = form.paymentMethod === "pix" ? "Pix" : "Cartão";

  const apply = (event) => {
    event.preventDefault();
    const valid = code.trim().toUpperCase() === COUPON.code;
    onApplyCoupon(valid ? COUPON.code : "");
    setError(valid ? "" : "Cupom não encontrado.");
  };

  const handleShippingSelect = (shippingId) => {
    setForm((prev) => ({ ...prev, shippingId }));
    setCheckoutError("");
  };

  const handleSendWhatsapp = () => {
    if (!form.name.trim()) {
      setCheckoutError("Informe seu nome completo.");
      return;
    }
    if (!isValidCpf(form.cpf)) {
      setCheckoutError("Informe um CPF válido.");
      return;
    }
    const cepDigits = form.cep.replace(/\D/g, "");
    if (
      cepDigits.length !== 8 ||
      !form.street.trim() ||
      !form.number.trim() ||
      !form.neighborhood.trim() ||
      !form.city.trim() ||
      form.state.trim().length !== 2
    ) {
      setCheckoutError("Preencha o endereço completo (CEP, rua, número, bairro, cidade e UF).");
      return;
    }
    if (!selectedShipping) {
      setCheckoutError("Selecione uma opção de frete disponível (Motoboy, SEDEX ou PAC).");
      return;
    }

    setCheckoutError("");
    setSent(true);
    const message = buildWhatsappMessage({
      items: cart.items,
      form,
      selectedShipping,
      paymentLabel,
      subtotal: cart.subtotal,
      discount,
      coupon,
      shippingCost,
      total,
    });
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const isCheckout = step === "checkout" && cart.items.length > 0;

  return (
    <Modal
      variant="drawer"
      title={isCheckout ? "Finalizar pedido" : "Meu carrinho"}
      onClose={onClose}
      footer={
        cart.items.length > 0 && (
          <AnimatePresence mode="wait" initial={false}>
            {isCheckout ? (
              <motion.div
                key="checkout-footer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2"
              >
                <AnimatePresence>
                  {checkoutError && (
                    <motion.p
                      key={checkoutError}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-center text-xs font-medium text-brand-wine"
                      role="alert"
                    >
                      {checkoutError}
                    </motion.p>
                  )}
                </AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center text-xs font-medium text-brand-primary"
                  >
                    Pedido pronto! Se o WhatsApp não abriu, clique novamente abaixo.
                  </motion.p>
                )}
                <motion.button
                  type="button"
                  onClick={handleSendWhatsapp}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary py-4 text-sm font-semibold text-brand-surface shadow-md transition-colors hover:bg-brand-primary-hover"
                >
                  Enviar pedido pelo WhatsApp
                </motion.button>
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutError("");
                      setSent(false);
                      setStep("cart");
                    }}
                    className="cursor-pointer rounded-full py-2 text-xs font-semibold text-brand-muted transition hover:text-brand-ink"
                  >
                    Voltar ao carrinho
                  </button>
                  {sent && (
                    <button
                      type="button"
                      onClick={() => {
                        cart.clear();
                        setSent(false);
                        setStep("cart");
                      }}
                      className="cursor-pointer rounded-full py-2 text-xs font-semibold text-brand-accent transition hover:underline"
                    >
                      Limpar carrinho
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.button
                key="cart-footer"
                type="button"
                onClick={() => setStep("checkout")}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary py-4 text-sm font-semibold text-brand-surface shadow-md transition-colors hover:bg-brand-primary-hover"
              >
                Continuar para o Checkout
              </motion.button>
            )}
          </AnimatePresence>
        )
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {cart.items.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center gap-3 py-20 text-center"
          >
            <Icon name="bag" className="h-10 w-10 text-brand-primary/50" />
            <p className="text-sm text-brand-muted">Seu carrinho está vazio.</p>
            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-surface"
            >
              Ver produtos
            </motion.button>
          </motion.div>
        ) : isCheckout ? (
          <motion.div
            key="checkout-step"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            className="flex flex-col gap-4"
          >
            <CheckoutForm
              form={form}
              onChange={setForm}
              onShippingSelect={handleShippingSelect}
              shippingOptions={shippingOptions}
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26, delay: 0.2 }}
              className="rounded-3xl bg-brand-surface p-4 shadow-sm"
            >
              <dl className="grid grid-cols-[1fr_auto] gap-y-2 px-1 text-sm">
                <dt>Pagamento</dt>
                <dd className="text-right font-semibold text-brand-ink">{paymentLabel}</dd>
                <dt>Subtotal</dt>
                <dd className="text-right font-semibold">{formatPrice(cart.subtotal)}</dd>
                {discount > 0 && (
                  <>
                    <dt>Desconto</dt>
                    <dd className="text-right font-semibold text-brand-primary">- {formatPrice(discount)}</dd>
                  </>
                )}
                <dt>Frete {selectedShipping ? `(${selectedShipping.label})` : ""}</dt>
                <dd className="text-right font-semibold">
                  {selectedShipping ? formatPrice(shippingCost) : "A calcular"}
                </dd>
                <dt className="border-t border-brand-primary/10 pt-2 font-bold">Total</dt>
                <dd className="border-t border-brand-primary/10 pt-2 text-right font-display text-lg font-extrabold text-brand-primary">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={total}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-block"
                    >
                      {formatPrice(total)}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </dl>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="cart-step"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
          >
            <motion.ul layout className="flex flex-col gap-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {cart.items.map(({ key, product, size, unitPrice, quantity, productId, sizeId }) => (
                  <motion.li
                    key={key}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -30, scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="flex gap-3 rounded-3xl bg-brand-surface p-2.5 shadow-sm"
                  >
                    <ProductImage product={product} className="h-24 w-24 shrink-0 rounded-2xl" />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold leading-snug text-brand-ink">{product.name}</p>
                          <p className="text-xs text-brand-muted">{size?.label ?? product.subtitle}</p>
                        </div>
                        <motion.button
                          type="button"
                          onClick={() => cart.remove(productId, sizeId)}
                          aria-label={`Remover ${product.name}`}
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.85 }}
                          className="cursor-pointer p-1 text-brand-muted hover:text-brand-wine"
                        >
                          <Icon name="trash" className="h-4 w-4" />
                        </motion.button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={unitPrice * quantity}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.15 }}
                            className="font-display text-sm font-bold"
                          >
                            {formatPrice(unitPrice * quantity)}
                          </motion.span>
                        </AnimatePresence>
                        <div className="flex items-center gap-2">
                          <motion.button
                            type="button"
                            onClick={() => cart.setQuantity(productId, sizeId, quantity - 1)}
                            disabled={quantity === 1}
                            aria-label={`Diminuir ${product.name}`}
                            whileTap={{ scale: 0.85 }}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand-canvas/60 text-brand-primary disabled:cursor-default disabled:opacity-40"
                          >
                            <Icon name="minus" className="h-4 w-4" />
                          </motion.button>
                          <motion.span
                            key={quantity}
                            initial={{ scale: 1.25 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 24 }}
                            className="w-5 text-center text-sm font-semibold"
                          >
                            {quantity}
                          </motion.span>
                          <motion.button
                            type="button"
                            onClick={() => cart.setQuantity(productId, sizeId, quantity + 1)}
                            aria-label={`Aumentar ${product.name}`}
                            whileTap={{ scale: 0.85 }}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand-primary text-brand-surface"
                          >
                            <Icon name="plus" className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            <motion.div
              layout
              className="mt-4 rounded-3xl bg-brand-surface p-4 shadow-sm"
            >
              <form onSubmit={apply} className="flex items-center gap-2 rounded-full bg-brand-cream py-1 pl-4 pr-1">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Cupom de desconto"
                  aria-label="Cupom de desconto"
                  className="min-w-0 flex-1 bg-transparent text-sm uppercase outline-none placeholder:normal-case"
                />
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.94 }}
                  className="cursor-pointer rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold text-brand-primary transition hover:bg-brand-primary/20"
                >
                  Aplicar
                </motion.button>
              </form>
              <p className="mt-1 px-2 text-xs text-brand-wine" aria-live="polite">{error}</p>

              <dl className="mt-2 grid grid-cols-[1fr_auto] gap-y-2 px-1 text-sm">
                <dt>Subtotal</dt>
                <dd className="text-right font-semibold">{formatPrice(cart.subtotal)}</dd>
                <dt>Desconto</dt>
                <dd className="text-right font-semibold text-brand-primary">- {formatPrice(discount)}</dd>
                <dt className="border-t border-brand-primary/10 pt-2 font-bold">Total</dt>
                <dd className="border-t border-brand-primary/10 pt-2 text-right font-display text-lg font-extrabold text-brand-primary">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={cart.subtotal - discount}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-block"
                    >
                      {formatPrice(cart.subtotal - discount)}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </dl>
              <p className="mt-3 px-1 text-xs leading-snug text-brand-muted">
                O frete (Motoboy, SEDEX ou PAC) será calculado na próxima etapa pelo seu CEP.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
