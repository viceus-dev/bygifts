// Dados gerais da loja. TROQUE o número pelo WhatsApp real (DDI + DDD + número).
export const WHATSAPP_NUMBER = "5591981032889";

export const COUPON = { code: "BIA5", rate: 0.05 };

export const discountedPrice = (cents, rate = COUPON.rate) =>
  Math.round(cents * (1 - rate));

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const formatPrice = (cents) =>
  (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
