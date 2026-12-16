import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatPrice } from "../../data/store";
import {
  fetchAddressByCep,
  formatCep,
  formatCpf,
} from "../../utils/shipping";

const inputClass =
  "w-full rounded-2xl bg-brand-cream px-3.5 py-2.5 text-sm text-brand-ink outline-none ring-1 ring-transparent transition focus:ring-brand-primary/40 placeholder:text-brand-muted/70";

const sectionMotion = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring", stiffness: 320, damping: 26, delay },
});

export default function CheckoutForm({ form, onChange, onShippingSelect, shippingOptions }) {
  const [cepStatus, setCepStatus] = useState({ loading: false, error: "" });
  const abortRef = useRef(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleField = (field, formatter) => (e) => {
    const value = formatter ? formatter(e.target.value) : e.target.value;
    onChange((prev) => ({ ...prev, [field]: value }));
  };

  const handleCepChange = (e) => {
    const formatted = formatCep(e.target.value);
    const digits = formatted.replace(/\D/g, "");

    onChange((prev) => ({ ...prev, cep: formatted }));
    abortRef.current?.abort();

    if (digits.length < 8) {
      setCepStatus({ loading: false, error: "" });
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setCepStatus({ loading: true, error: "" });

    fetchAddressByCep(digits, controller.signal)
      .then((address) => {
        onChange((prev) => ({
          ...prev,
          street: address.street || prev.street,
          neighborhood: address.neighborhood || prev.neighborhood,
          city: address.city || prev.city,
          state: address.state || prev.state,
          shippingId:
            prev.shippingId === "motoboy" && address.state !== "PA" ? "" : prev.shippingId,
        }));
        setCepStatus({ loading: false, error: "" });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setCepStatus({
          loading: false,
          error: err.message || "Não foi possível buscar o CEP.",
        });
      });
  };

  return (
    <div className="flex flex-col gap-4">
      <motion.section {...sectionMotion(0.02)} className="rounded-3xl bg-brand-surface p-4 shadow-sm">
        <h3 className="mb-3 text-sm font-bold text-brand-ink">Dados pessoais</h3>
        <div className="flex flex-col gap-2.5">
          <div>
            <label htmlFor="checkout-name" className="mb-1 block text-xs font-medium text-brand-muted">
              Nome completo *
            </label>
            <input
              id="checkout-name"
              type="text"
              required
              value={form.name}
              onChange={handleField("name")}
              placeholder="Seu nome completo"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="checkout-cpf" className="mb-1 block text-xs font-medium text-brand-muted">
              CPF *
            </label>
            <input
              id="checkout-cpf"
              type="text"
              inputMode="numeric"
              required
              value={form.cpf}
              onChange={handleField("cpf", formatCpf)}
              placeholder="000.000.000-00"
              className={inputClass}
            />
          </div>
        </div>
      </motion.section>

      <motion.section {...sectionMotion(0.07)} className="rounded-3xl bg-brand-surface p-4 shadow-sm">
        <h3 className="mb-3 text-sm font-bold text-brand-ink">Endereço de entrega</h3>
        <div className="flex flex-col gap-2.5">
          <div>
            <label htmlFor="checkout-cep" className="mb-1 block text-xs font-medium text-brand-muted">
              CEP *
            </label>
            <input
              id="checkout-cep"
              type="text"
              inputMode="numeric"
              required
              value={form.cep}
              onChange={handleCepChange}
              placeholder="00000-000"
              className={inputClass}
            />
            <AnimatePresence mode="wait">
              {cepStatus.loading && (
                <motion.p
                  key="loading"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-1 text-xs text-brand-primary"
                >
                  Buscando endereço e calculando frete...
                </motion.p>
              )}
              {cepStatus.error && (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-1 text-xs text-brand-wine"
                >
                  {cepStatus.error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div>
            <label htmlFor="checkout-street" className="mb-1 block text-xs font-medium text-brand-muted">
              Rua *
            </label>
            <input
              id="checkout-street"
              type="text"
              required
              value={form.street}
              onChange={handleField("street")}
              placeholder="Rua, avenida, travessa..."
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-[110px_1fr] gap-2.5">
            <div>
              <label htmlFor="checkout-number" className="mb-1 block text-xs font-medium text-brand-muted">
                Número *
              </label>
              <input
                id="checkout-number"
                type="text"
                required
                value={form.number}
                onChange={handleField("number")}
                placeholder="Nº"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="checkout-complement" className="mb-1 block text-xs font-medium text-brand-muted">
                Complemento
              </label>
              <input
                id="checkout-complement"
                type="text"
                value={form.complement}
                onChange={handleField("complement")}
                placeholder="Apto, bloco, ref..."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="checkout-neighborhood" className="mb-1 block text-xs font-medium text-brand-muted">
              Bairro *
            </label>
            <input
              id="checkout-neighborhood"
              type="text"
              required
              value={form.neighborhood}
              onChange={handleField("neighborhood")}
              placeholder="Bairro"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-[1fr_76px] gap-2.5">
            <div>
              <label htmlFor="checkout-city" className="mb-1 block text-xs font-medium text-brand-muted">
                Cidade *
              </label>
              <input
                id="checkout-city"
                type="text"
                required
                value={form.city}
                onChange={handleField("city")}
                placeholder="Cidade"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="checkout-state" className="mb-1 block text-xs font-medium text-brand-muted">
                UF *
              </label>
              <input
                id="checkout-state"
                type="text"
                maxLength={2}
                required
                value={form.state}
                onChange={handleField("state", (v) => v.toUpperCase().replace(/[^A-Z]/g, ""))}
                placeholder="UF"
                className={`${inputClass} uppercase`}
              />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...sectionMotion(0.12)} className="rounded-3xl bg-brand-surface p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-bold text-brand-ink">Opções de frete *</h3>
        <AnimatePresence mode="wait">
          {shippingOptions.length === 0 ? (
            <motion.p
              key="empty-shipping"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-brand-muted"
            >
              Informe o CEP acima para calcular Motoboy, SEDEX e PAC.
            </motion.p>
          ) : (
            <motion.div
              key="shipping-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-2"
            >
              {shippingOptions.map((option, idx) => {
                const selected = form.shippingId === option.id && option.available;
                return (
                  <motion.label
                    key={option.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 26, delay: idx * 0.04 }}
                    whileTap={option.available ? { scale: 0.98 } : undefined}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition-colors ${
                      !option.available
                        ? "cursor-not-allowed border-transparent bg-brand-cream/60 opacity-60"
                        : selected
                        ? "cursor-pointer border-brand-primary bg-brand-primary/5 shadow-sm"
                        : "cursor-pointer border-transparent bg-brand-cream hover:border-brand-primary/20"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="shipping"
                        value={option.id}
                        disabled={!option.available}
                        checked={selected}
                        onChange={() => onShippingSelect(option.id)}
                        className="accent-brand-primary"
                      />
                      <div>
                        <p className="text-sm font-semibold text-brand-ink">{option.label}</p>
                        <p className="text-xs text-brand-muted">{option.estimate}</p>
                      </div>
                    </div>
                    <span className="font-display text-sm font-bold text-brand-primary">
                      {option.available ? formatPrice(option.price) : "Indisponível"}
                    </span>
                  </motion.label>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      <motion.section {...sectionMotion(0.17)} className="rounded-3xl bg-brand-surface p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-bold text-brand-ink">Forma de pagamento *</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: "pix", label: "Pix", hint: "Chave enviada no WhatsApp" },
            { id: "cartao", label: "Cartão", hint: "Link enviado no WhatsApp" },
          ].map((method) => {
            const selected = form.paymentMethod === method.id;
            return (
              <motion.label
                key={method.id}
                whileTap={{ scale: 0.97 }}
                className={`relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border px-3 py-3 text-center transition-colors ${
                  selected
                    ? "border-brand-primary text-brand-surface"
                    : "border-transparent bg-brand-cream text-brand-ink hover:border-brand-primary/20"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="checkout-payment-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-brand-primary"
                    aria-hidden="true"
                  />
                )}
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selected}
                  onChange={handleField("paymentMethod")}
                  className="sr-only"
                />
                <span className="relative z-10 text-sm font-semibold">{method.label}</span>
                <span
                  className={`relative z-10 mt-0.5 text-[11px] ${
                    selected ? "text-brand-surface/85" : "text-brand-muted"
                  }`}
                >
                  {method.hint}
                </span>
              </motion.label>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
