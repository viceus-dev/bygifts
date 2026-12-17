import calendarioCard from "../assets/images/calendario-magnetico-2027-card.jpg";
import kitEspecialImg from "../assets/images/kit-especial-enfeites-imas.jpg";
import fotoimasPersonalizadosImg from "../assets/images/fotoimas-personalizados.jpg";
import fotoimasEmpresariaisImg from "../assets/images/fotoimas-empresariais.jpg";
import foto10x15Img from "../assets/images/foto-10x15.jpg";
import miniPolaroidImg from "../assets/images/mini-polaroid.jpg";
import kit2PhotocardsImg from "../assets/images/kit-2-photocards.jpg";
import brindesNatalinosImg from "../assets/images/products/brindes natalinos.png";
import gabaritoCalendarioImg from "../assets/images/products/gabarito calendário.png";
import gabarito6x1Img from "../assets/images/products/gabarito 6.1.png";
import gabarito6x3Img from "../assets/images/products/gabarito 6.3.png";
import gabaritoAnoNovoImg from "../assets/images/products/gabarito ano novo.png";

/*
  CATÁLOGO REAL DA LOJA (By Gifts da Bia)
  - Valores em centavos (ex.: 7990 = R$ 79,90).
  - Peso estimado em gramas (`weightGrams`) usado no cálculo dinâmico de frete.
  - Todos os pedidos são finalizados pelo Checkout com envio para o WhatsApp.
  - Produtos sem `image` exibem automaticamente o quadro "Foto em breve".
*/

export const categories = [
  { id: "todos", label: "Todos" },
  { id: "personalizados", label: "Personalizados" },
  { id: "fotos", label: "Fotos & Polaroids" },
  { id: "brindes", label: "Kits & Brindes" },
];

export const products = [
  {
    id: "calendario-magnetico-2027",
    name: "Calendário Magnético 2027",
    subtitle: "12 ímãs personalizados, um para cada mês",
    category: "personalizados",
    price: 13900,
    weightGrams: 350,
    active: true,
    featured: true,
    hasDiscount: true,
    image: calendarioCard,
    imagePosition: "object-center",
    description:
      "Doze ímãs com as suas fotos para acompanhar todo o ano na geladeira. Após finalizar o pedido pelo WhatsApp, você envia suas fotos e aprova a arte antes da produção.",
  },
  {
    id: "kit-especial-enfeites-imas",
    name: "Kit Especial: 3 Enfeites + 3 Ímãs",
    subtitle: "Combo afetivo completo para presentear",
    category: "brindes",
    price: 7990,
    weightGrams: 300,
    active: true,
    hasDiscount: true,
    image: kitEspecialImg,
    imagePosition: "object-center",
    description:
      "Kit especial com 3 enfeites decorativos e 3 ímãs personalizados. Ideal para presentear com carinho em datas especiais.",
  },
  {
    id: "fotoimas-personalizados",
    name: "Fotoímãs Personalizados",
    subtitle: "Suas lembranças favoritas em ímã",
    category: "personalizados",
    price: 1500,
    weightGrams: 120,
    active: true,
    hasDiscount: true,
    image: fotoimasPersonalizadosImg,
    imagePosition: "object-center",
    description:
      "Fotoímãs feitos com as suas fotos preferidas e acabamento cuidadoso. A arte é revisada com você pelo WhatsApp antes da produção.",
  },
  {
    id: "fotoimas-empresariais",
    name: "Fotoímãs Empresariais",
    subtitle: "Sua marca presente no dia a dia do cliente",
    category: "brindes",
    price: 900,
    weightGrams: 100,
    active: true,
    hasDiscount: true,
    image: fotoimasEmpresariaisImg,
    imagePosition: "object-[center_65%]",
    description:
      "Ímãs personalizados com a identidade da sua empresa para fidelizar clientes e divulgar seu negócio com carinho.",
  },
  {
    id: "foto-10x15",
    name: "Foto 10x15",
    subtitle: "Revelação tradicional 10×15 cm",
    category: "fotos",
    price: 700,
    weightGrams: 60,
    active: true,
    hasDiscount: true,
    image: foto10x15Img,
    imagePosition: "object-center",
    description:
      "Impressão fotográfica clássica no formato 10×15 cm para álbuns, porta-retratos e recordações.",
  },
  {
    id: "mini-polaroid",
    name: "Mini Polaroid",
    subtitle: "Formato retrô delicado para colecionar",
    category: "fotos",
    price: 500,
    weightGrams: 50,
    active: true,
    hasDiscount: false,
    image: miniPolaroidImg,
    imagePosition: "object-center",
    description:
      "Foto no estilo mini polaroid para decorar murais, cadernos, presentes ou guardar momentos especiais.",
  },
  {
    id: "kit-2-photocards",
    name: "Kit com 2 Photocards",
    subtitle: "Par de cards impressos com qualidade",
    category: "fotos",
    price: 500,
    weightGrams: 50,
    active: true,
    hasDiscount: false,
    image: kit2PhotocardsImg,
    imagePosition: "object-center",
    description:
      "Kit com 2 photocards personalizados com suas fotos ou artes favoritas para colecionar ou presentear.",
  },
  {
    id: "gabarito-brindes-natalinos",
    name: "Gabarito Brindes Natalinos",
    subtitle: "Arquivo digital para criar brindes natalinos",
    category: "brindes",
    price: 500,
    weightGrams: 0,
    active: true,
    hasDiscount: false,
    image: brindesNatalinosImg,
    imagePosition: "object-center",
    purchaseUrl: "https://pay.kiwify.com.br/CACeqF5",
    description:
      "Gabarito digital de brindes natalinos. Produto Kiwify com compra única, sem desconto.",
  },
  {
    id: "gabarito-calendario",
    name: "Gabarito Calendário",
    subtitle: "Arquivo digital para montar seu calendário",
    category: "brindes",
    price: 2290,
    weightGrams: 0,
    active: true,
    hasDiscount: false,
    image: gabaritoCalendarioImg,
    imagePosition: "object-center",
    purchaseUrl: "https://pay.kiwify.com.br/6TCE26z",
    description:
      "Gabarito digital para criar um calendário. Produto Kiwify com compra única, sem desconto.",
  },
  {
    id: "gabarito-6x1",
    name: "Gabarito 6x1",
    subtitle: "Arquivo digital para personalização",
    category: "brindes",
    price: 990,
    weightGrams: 0,
    active: true,
    hasDiscount: false,
    image: gabarito6x1Img,
    imagePosition: "object-center",
    purchaseUrl: "https://pay.kiwify.com.br/NGISYvv",
    description:
      "Gabarito digital 6x1. Produto Kiwify com compra única, sem desconto.",
  },
  {
    id: "gabarito-6x3",
    name: "Gabarito 6x3",
    subtitle: "Arquivo digital para personalização",
    category: "brindes",
    price: 990,
    weightGrams: 0,
    active: true,
    hasDiscount: false,
    image: gabarito6x3Img,
    imagePosition: "object-center",
    purchaseUrl: "https://pay.kiwify.com.br/HiR50gN",
    description:
      "Gabarito digital 6x3. Produto Kiwify com compra única, sem desconto.",
  },
  {
    id: "gabarito-ano-novo",
    name: "Gabarito Ano Novo",
    subtitle: "Arquivo digital para criar brindes de Ano Novo",
    category: "brindes",
    price: 2000,
    weightGrams: 0,
    active: true,
    hasDiscount: false,
    image: gabaritoAnoNovoImg,
    imagePosition: "object-center",
    purchaseUrl: "https://pay.kiwify.com.br/SKAA265",
    description:
      "Gabarito digital de Ano Novo. Produto Kiwify com compra única, sem desconto.",
  },
];
