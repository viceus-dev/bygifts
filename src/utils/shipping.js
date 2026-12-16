export const INITIAL_CHECKOUT_FORM = {
  name: "",
  cpf: "",
  cep: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
  shippingId: "",
  paymentMethod: "pix",
};

export const formatCep = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
};

export const formatCpf = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
};

export function isValidCpf(cpf) {
  const digits = cpf.replace(/\D/g, "");
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;

  const calcDigit = (sliceLen) => {
    let sum = 0;
    for (let i = 0; i < sliceLen; i += 1) {
      sum += Number(digits[i]) * (sliceLen + 1 - i);
    }
    const mod = (sum * 10) % 11;
    return mod === 10 ? 0 : mod;
  };

  return calcDigit(9) === Number(digits[9]) && calcDigit(10) === Number(digits[10]);
}

export async function fetchAddressByCep(cep, signal) {
  const digits = cep.replace(/\D/g, "");
  if (digits.length !== 8) {
    throw new Error("CEP inválido.");
  }

  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal });
  if (!response.ok) {
    throw new Error("Erro ao consultar CEP.");
  }

  const data = await response.json();
  if (data.erro) {
    throw new Error("CEP não encontrado.");
  }

  return {
    street: data.logradouro || "",
    neighborhood: data.bairro || "",
    city: data.localidade || "",
    state: data.uf || "",
  };
}

// Origem da loja: Belém / PA (DDD 91)
const ORIGIN_CEP_PREFIX = 660;

const UF_BASE_RATES = {
  // Norte
  PA: { pac: 1990, sedex: 3290, pacDays: "3 a 6 dias úteis", sedexDays: "1 a 2 dias úteis" },
  AP: { pac: 2690, sedex: 4490, pacDays: "5 a 9 dias úteis", sedexDays: "2 a 4 dias úteis" },
  AM: { pac: 2990, sedex: 4990, pacDays: "6 a 11 dias úteis", sedexDays: "3 a 5 dias úteis" },
  MA: { pac: 2590, sedex: 4290, pacDays: "5 a 8 dias úteis", sedexDays: "2 a 4 dias úteis" },
  TO: { pac: 2790, sedex: 4690, pacDays: "5 a 9 dias úteis", sedexDays: "2 a 4 dias úteis" },
  RR: { pac: 3490, sedex: 5890, pacDays: "8 a 14 dias úteis", sedexDays: "3 a 6 dias úteis" },
  RO: { pac: 3390, sedex: 5690, pacDays: "8 a 13 dias úteis", sedexDays: "3 a 6 dias úteis" },
  AC: { pac: 3590, sedex: 6190, pacDays: "9 a 15 dias úteis", sedexDays: "4 a 7 dias úteis" },
  // Nordeste
  PI: { pac: 2890, sedex: 4890, pacDays: "6 a 10 dias úteis", sedexDays: "2 a 4 dias úteis" },
  CE: { pac: 3090, sedex: 5290, pacDays: "6 a 11 dias úteis", sedexDays: "3 a 5 dias úteis" },
  RN: { pac: 3190, sedex: 5490, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  PB: { pac: 3190, sedex: 5490, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  PE: { pac: 3190, sedex: 5490, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  AL: { pac: 3290, sedex: 5590, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  SE: { pac: 3290, sedex: 5590, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  BA: { pac: 3190, sedex: 5490, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  // Centro-Oeste
  DF: { pac: 3090, sedex: 5290, pacDays: "6 a 10 dias úteis", sedexDays: "2 a 4 dias úteis" },
  GO: { pac: 3090, sedex: 5290, pacDays: "6 a 10 dias úteis", sedexDays: "2 a 4 dias úteis" },
  MT: { pac: 3290, sedex: 5590, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  MS: { pac: 3390, sedex: 5790, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  // Sudeste
  SP: { pac: 3290, sedex: 5690, pacDays: "7 a 11 dias úteis", sedexDays: "2 a 5 dias úteis" },
  RJ: { pac: 3390, sedex: 5890, pacDays: "7 a 12 dias úteis", sedexDays: "2 a 5 dias úteis" },
  MG: { pac: 3290, sedex: 5690, pacDays: "7 a 12 dias úteis", sedexDays: "2 a 5 dias úteis" },
  ES: { pac: 3390, sedex: 5890, pacDays: "7 a 12 dias úteis", sedexDays: "3 a 5 dias úteis" },
  // Sul
  PR: { pac: 3490, sedex: 6090, pacDays: "8 a 13 dias úteis", sedexDays: "3 a 6 dias úteis" },
  SC: { pac: 3590, sedex: 6290, pacDays: "8 a 14 dias úteis", sedexDays: "3 a 6 dias úteis" },
  RS: { pac: 3690, sedex: 6490, pacDays: "8 a 15 dias úteis", sedexDays: "3 a 6 dias úteis" },
};

const DEFAULT_RATE = {
  pac: 3290,
  sedex: 5690,
  pacDays: "7 a 12 dias úteis",
  sedexDays: "3 a 5 dias úteis",
};

const METRO_CITIES_PA = new Set([
  "belem",
  "belém",
  "ananindeua",
  "marituba",
  "benevides",
  "santa barbara do para",
  "santa bárbara do pará",
]);

function normalizeCity(city) {
  return city
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

/**
 * Calcula dinamicamente Motoboy, SEDEX e PAC a partir do CEP, UF, cidade e peso do carrinho.
 */
export function calculateShippingOptions({
  cep = "",
  state = "",
  city = "",
  weightGrams = 300,
}) {
  const digits = cep.replace(/\D/g, "");
  if (digits.length !== 8) return [];

  const uf = state.trim().toUpperCase();
  const base = UF_BASE_RATES[uf] || DEFAULT_RATE;

  // Fator de peso: primeiros 300g inclusos; cada faixa adicional de 300g soma acréscimo
  const extraTiers = Math.max(0, Math.ceil((weightGrams - 300) / 300));

  // Variação dinâmica por faixa de CEP (interior tende a ter acréscimo em relação à capital)
  const cepPrefix = Number(digits.slice(0, 3));
  const sectorDigit = Number(digits[2]) || 0;
  const isInteriorCep = Number(digits[1]) >= 5 || sectorDigit >= 6;
  const interiorSurchargePac = isInteriorCep ? 350 : 0;
  const interiorSurchargeSedex = isInteriorCep ? 550 : 0;

  const pacPrice = base.pac + interiorSurchargePac + extraTiers * 350;
  const sedexPrice = base.sedex + interiorSurchargeSedex + extraTiers * 600;

  // Motoboy dinâmico para Belém e Região Metropolitana (PA)
  const cleanCity = normalizeCity(city);
  const isBelem = cleanCity === "belem";
  const isMetroPa = uf === "PA" && METRO_CITIES_PA.has(cleanCity);

  let motoboyOption;
  if (isBelem) {
    const zoneDistance = Math.min(8, Math.abs(cepPrefix - ORIGIN_CEP_PREFIX));
    const motoboyPrice = 1200 + zoneDistance * 100 + Math.floor(extraTiers / 2) * 200;
    motoboyOption = {
      id: "motoboy",
      label: "Motoboy",
      price: motoboyPrice,
      available: true,
      estimate: "Entrega no mesmo dia ou próximo dia útil",
    };
  } else if (isMetroPa) {
    const zoneOffset = (Number(digits[4]) || 0) * 50;
    const motoboyPrice = 1800 + zoneOffset + Math.floor(extraTiers / 2) * 200;
    motoboyOption = {
      id: "motoboy",
      label: "Motoboy",
      price: motoboyPrice,
      available: true,
      estimate: "Entrega regional em até 1 dia útil",
    };
  } else if (uf === "PA") {
    motoboyOption = {
      id: "motoboy",
      label: "Motoboy",
      price: 2800 + extraTiers * 250,
      available: true,
      estimate: "Entrega via portador / região PA",
    };
  } else {
    motoboyOption = {
      id: "motoboy",
      label: "Motoboy",
      price: null,
      available: false,
      estimate: "Disponível apenas para Belém e região (PA)",
    };
  }

  return [
    motoboyOption,
    {
      id: "sedex",
      label: "SEDEX",
      price: sedexPrice,
      available: true,
      estimate: base.sedexDays,
    },
    {
      id: "pac",
      label: "PAC",
      price: pacPrice,
      available: true,
      estimate: base.pacDays,
    },
  ];
}
