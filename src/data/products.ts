// Preços sujeitos a confirmação no momento da encomenda.

export type Category =
  | "boxes"
  | "breakfast"
  | "sweets"
  | "cookies"
  | "chocolates"
  | "artisan"
  | "kits"
  | "occasions"
  | "corporate";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  tags: string[];
  image: string;
  imageAlt: string;
  popular?: boolean;
}

export const categories: { id: Category; label: string }[] = [
  { id: "boxes", label: "Boxes Presente" },
  { id: "breakfast", label: "Pequeno-almoço" },
  { id: "sweets", label: "Doces" },
  { id: "cookies", label: "Cookies" },
  { id: "chocolates", label: "Chocolates" },
  { id: "artisan", label: "Artesanais" },
  { id: "kits", label: "Kits" },
  { id: "occasions", label: "Ocasiões" },
  { id: "corporate", label: "Corporativo" },
];

export const products: Product[] = [
  {
    id: "box-encanto",
    name: "Box Encanto",
    description:
      "A nossa Box assinatura. Uma seleção cuidadosa de produtos artesanais para quem merece um momento especial.",
    price: 29,
    category: "boxes",
    tags: ["presente", "artesanal", "especial"],
    image:
      "/images/products/box-encanto-mimo.jpg",
    imageAlt: "Box Encanto Mimo com Licor Beirão e café",
    popular: true,
  },
  {
    id: "box-romantica",
    name: "Box Romântica",
    description:
      "Para dizer o que as palavras, às vezes, não conseguem. Uma Box pensada para os momentos de amor.",
    price: 39,
    category: "boxes",
    tags: ["amor", "romântico", "casal"],
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Box romântica com flores e detalhes delicados",
    popular: true,
  },
  {
    id: "box-parabens",
    name: "Box Parabéns",
    description:
      "Porque um aniversário merece mais do que uma simples prenda. Uma Box cheia de surpresas.",
    price: 35,
    category: "boxes",
    tags: ["aniversário", "celebração"],
    image:
      "/images/products/box-presente-balao.jpg",
    imageAlt: "Box Parabéns Encanto Box com balão",
  },
  {
    id: "box-obrigado",
    name: "Box Obrigado",
    description:
      "Um gesto de gratidão que não se esquece. Para dizer obrigado de uma forma que fica na memória.",
    price: 25,
    category: "boxes",
    tags: ["agradecimento", "gratidão"],
    image:
      "/images/products/box-celofane-verde.jpg",
    imageAlt: "Box Obrigado Encanto Box com laço verde",
  },
  {
    id: "box-baby",
    name: "Box Baby",
    description:
      "Para celebrar a chegada de uma nova vida com ternura e delicadeza.",
    price: 42,
    category: "boxes",
    tags: ["nascimento", "bebé", "família"],
    image:
      "/images/products/box-laco-verde.jpg",
    imageAlt: "Box Baby Encanto Box com apresentação delicada",
  },
  {
    id: "box-premium",
    name: "Box Premium",
    description:
      "A nossa Box de eleição. Uma experiência completa para os momentos mais especiais da vida.",
    price: 65,
    category: "boxes",
    tags: ["premium", "especial"],
    image:
      "/images/products/box-presente-mateus.jpg",
    imageAlt: "Box Premium Encanto Box com Mateus Rosé",
    popular: true,
  },
  {
    id: "box-personalizada",
    name: "Box Personalizada",
    description:
      "Criada à sua medida. Escolha os produtos, a embalagem e a mensagem. Um presente único, como quem vai receber.",
    price: 45,
    category: "boxes",
    tags: ["personalizado", "custom", "especial"],
    image:
      "https://images.unsplash.com/photo-1668127039852-0e7c8b3a1601?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Box personalizada com laço artesanal",
  },
  {
    id: "box-cafe-manha",
    name: "Box Café da Manhã",
    description:
      "Um pequeno-almoço especial para começar o dia com um sorriso. Doces, compotas e tudo o que faz a manhã perfeita.",
    price: 35,
    category: "breakfast",
    tags: ["pequeno-almoço", "manhã", "especial"],
    image:
      "/images/products/box-cafe-croissant.jpg",
    imageAlt: "Box Café da Manhã Encanto Box com croissant",
    popular: true,
  },
  {
    id: "mini-box-doce",
    name: "Mini Box Doce",
    description:
      "Uma pequena caixa com grandes doçuras. Para os momentos em que um detalhe faz toda a diferença.",
    price: 18,
    category: "sweets",
    tags: ["doces", "mini", "presente"],
    image:
      "https://images.unsplash.com/photo-1548741487-18d363dc4469?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Mini box com doces artesanais",
  },
  {
    id: "caixa-doces-variados",
    name: "Caixa Doces Variados",
    description:
      "Uma seleção de doces artesanais preparados com amor. Para adoçar qualquer momento.",
    price: 22,
    category: "sweets",
    tags: ["doces", "artesanal", "variado"],
    image:
      "https://images.unsplash.com/photo-1687795097254-f019f9d7fd17?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Caixa de doces variados",
  },
  {
    id: "cookie-chocolate",
    name: "Cookie Chocolate",
    description:
      "Feito à mão, com chocolate de qualidade. Um clássico que nunca cansa.",
    price: 2.5,
    category: "cookies",
    tags: ["cookie", "chocolate", "artesanal"],
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Cookie de chocolate artesanal",
    popular: true,
  },
  {
    id: "cookie-baunilha",
    name: "Cookie Baunilha",
    description:
      "Suave, delicado e irresistível. O cookie de baunilha que se faz lembrar.",
    price: 2.5,
    category: "cookies",
    tags: ["cookie", "baunilha", "artesanal"],
    image:
      "https://images.unsplash.com/photo-1630985191466-2c3ac59eaccb?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Cookie de baunilha artesanal",
  },
  {
    id: "caixa-cookies",
    name: "Caixa de Cookies",
    description:
      "Uma seleção de cookies artesanais em embalagem especial. Para oferecer ou para saborear.",
    price: 16,
    category: "cookies",
    tags: ["cookies", "caixa", "oferta"],
    image:
      "/images/products/cookies-artesanais.jpg",
    imageAlt: "Cookies artesanais Encanto Box",
  },
  {
    id: "chocolate-artesanal",
    name: "Chocolate Artesanal",
    description:
      "Feito à mão com ingredientes selecionados. Cada peça é uma pequena obra de arte.",
    price: 4.5,
    category: "chocolates",
    tags: ["chocolate", "artesanal", "premium"],
    image:
      "https://images.unsplash.com/photo-1545015451-f05567aa6bcc?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Chocolate artesanal",
    popular: true,
  },
  {
    id: "caixa-chocolates",
    name: "Caixa de Chocolates",
    description:
      "Uma seleção de chocolates artesanais para os amantes do verdadeiro chocolate.",
    price: 28,
    category: "chocolates",
    tags: ["chocolates", "caixa", "premium"],
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Caixa de chocolates gourmet",
  },
  {
    id: "bombons-artesanais",
    name: "Bombons Artesanais",
    description:
      "Bombons delicados, criados à mão com recheios únicos. Uma surpresa a cada mordida.",
    price: 12,
    category: "chocolates",
    tags: ["bombons", "chocolate", "artesanal"],
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Bombons e chocolates artesanais",
  },
  {
    id: "cartao-personalizado",
    name: "Cartão Personalizado",
    description:
      "Um cartão feito com papel artesanal e uma mensagem que vem do coração.",
    price: 3.5,
    category: "artisan",
    tags: ["cartão", "personalizado", "papel"],
    image:
      "https://images.unsplash.com/photo-1633169433460-077cbf735412?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Cartão artesanal personalizado",
  },
  {
    id: "decoracao-botanica",
    name: "Decoração Botânica",
    description:
      "Flores secas e elementos naturais para decorar e perfumar a sua Box.",
    price: 5,
    category: "artisan",
    tags: ["flores", "botânico", "natural"],
    image:
      "https://images.unsplash.com/photo-1762543783824-8034f31e1b22?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Decoração botânica com flores secas",
  },
  {
    id: "kit-spa",
    name: "Kit Bem-estar",
    description:
      "Um kit pensado para mimar quem merece. Produtos naturais para um momento de cuidado.",
    price: 45,
    category: "kits",
    tags: ["spa", "bem-estar", "cuidado"],
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Kit bem-estar com vela aromática",
  },
  {
    id: "kit-gourmet",
    name: "Kit Gourmet",
    description:
      "Para os apreciadores dos bons sabores. Uma seleção de produtos gourmet artesanais.",
    price: 55,
    category: "kits",
    tags: ["gourmet", "sabor", "premium"],
    image:
      "https://images.unsplash.com/photo-1606498679463-30a0eb8824e1?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Kit gourmet artesanal",
  },
  {
    id: "box-natal",
    name: "Box de Natal",
    description:
      "A magia do Natal numa Box preparada com todo o carinho. Um presente que aquece o coração.",
    price: 48,
    category: "occasions",
    tags: ["natal", "festas", "presente"],
    image:
      "https://images.unsplash.com/photo-1610377507996-dcd4f0cfc125?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Box de Natal artesanal",
  },
  {
    id: "box-dia-mae",
    name: "Box Dia da Mãe",
    description:
      "Para a pessoa mais especial da sua vida. Uma Box preparada com o amor que ela merece.",
    price: 42,
    category: "occasions",
    tags: ["mãe", "família", "amor"],
    image:
      "https://images.unsplash.com/photo-1590531189261-e023a9f89cb0?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Box Dia da Mãe com flores",
    popular: true,
  },
  {
    id: "box-coimbra",
    name: "Box Coimbra",
    description:
      "Um pedaço de Coimbra para oferecer. Produtos locais que contam a história desta cidade única.",
    price: 38,
    category: "occasions",
    tags: ["coimbra", "local", "especial"],
    image:
      "/images/products/box-cafe-cerejas.jpg",
    imageAlt: "Box Coimbra Encanto Box com cerejas e uvas",
  },
  {
    id: "box-corporativa",
    name: "Box Corporativa",
    description:
      "Presentes corporativos com identidade. Personalizados com a sua marca para clientes e colaboradores.",
    price: 50,
    category: "corporate",
    tags: ["empresas", "corporativo", "personalizado"],
    image:
      "https://images.unsplash.com/photo-1545844568-98bb15133ec0?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Box corporativa elegante",
    popular: true,
  },
  {
    id: "kit-corporativo-premium",
    name: "Kit Corporativo Premium",
    description:
      "Para eventos e datas especiais da sua empresa. Uma experiência que os seus colaboradores não esquecem.",
    price: 80,
    category: "corporate",
    tags: ["empresas", "eventos", "premium"],
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Kit corporativo premium",
  },
  {
    id: "box-momento-doce",
    name: "Box Momento Doce",
    description:
      "Para quem adora doçura. Uma seleção delicada de cookies, chocolates e surpresas artesanais.",
    price: 32,
    category: "boxes",
    tags: ["doces", "presente", "carinho"],
    image:
      "/images/products/box-cafe-kiwi.jpg",
    imageAlt: "Box Momento Doce Encanto Box com frutas",
    popular: true,
  },
  {
    id: "cookie-amendoa",
    name: "Cookie Amêndoa",
    description:
      "Crocante por fora, suave por dentro. Feito com amêndoas selecionadas.",
    price: 2.8,
    category: "cookies",
    tags: ["cookie", "amêndoa", "artesanal"],
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Cookie de amêndoa artesanal",
  },
  {
    id: "compota-artesanal",
    name: "Compota Artesanal",
    description:
      "Fruta de temporada transformada em doçura caseira. Ideal para pequenos-almoços especiais.",
    price: 6.5,
    category: "breakfast",
    tags: ["compota", "pequeno-almoço", "local"],
    image:
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Frasco de compota artesanal",
  },
  {
    id: "cha-floral",
    name: "Chá Floral",
    description:
      "Uma mistura suave de ervas e flores. Para acompanhar o momento com serenidade.",
    price: 7.5,
    category: "artisan",
    tags: ["chá", "floral", "bem-estar"],
    image:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Chá floral em embalagem",
  },
  {
    id: "vela-aroma",
    name: "Vela Aromática",
    description:
      "Cera natural e fragrância delicada. Um detalhe que prolonga o encanto além da Box.",
    price: 14,
    category: "artisan",
    tags: ["vela", "aroma", "casa"],
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Vela aromática artesanal",
  },
  {
    id: "box-dia-pai",
    name: "Box Dia do Pai",
    description:
      "Um gesto especial para quem sempre cuidou. Sabores e detalhes pensados com gratidão.",
    price: 40,
    category: "occasions",
    tags: ["pai", "família", "agradecimento"],
    image:
      "https://images.unsplash.com/photo-1625552186152-668cd2f0b707?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Box Dia do Pai",
  },
  {
    id: "mel-artesanal",
    name: "Mel Artesanal",
    description:
      "Mel puro de produtores locais. Um toque dourado para a sua Box de pequeno-almoço.",
    price: 8,
    category: "breakfast",
    tags: ["mel", "local", "natural"],
    image:
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&h=600&fit=crop&auto=format",
    imageAlt: "Frascos de mel artesanal",
  },
];

// Products available in the Box Builder
export const builderProducts = products.filter((p) =>
  ["cookies", "chocolates", "artisan", "sweets", "breakfast"].includes(
    p.category
  )
);

export const boxSizes = [
  {
    id: "pequena",
    label: "Pequena",
    description: "Até 4 produtos",
    price: 5,
    maxItems: 4,
  },
  {
    id: "media",
    label: "Média",
    description: "Até 7 produtos",
    price: 8,
    maxItems: 7,
  },
  {
    id: "grande",
    label: "Grande",
    description: "Até 12 produtos",
    price: 12,
    maxItems: 12,
  },
  {
    id: "premium",
    label: "Premium",
    description: "Sem limite",
    price: 18,
    maxItems: 99,
  },
];

export const occasions = [
  { id: "aniversario", label: "Aniversário" },
  { id: "romantico", label: "Romântico" },
  { id: "nascimento", label: "Nascimento" },
  { id: "agradecimento", label: "Agradecimento" },
  { id: "dia-mae", label: "Dia da Mãe" },
  { id: "dia-pai", label: "Dia do Pai" },
  { id: "natal", label: "Natal" },
  { id: "corporativo", label: "Corporativo" },
  { id: "sem-ocasiao", label: "Sem ocasião" },
  { id: "surpresa", label: "Quero surpreender" },
];

export const packagingColors = [
  { id: "creme", label: "Creme Natural", color: "#F0EBE0" },
  { id: "sage", label: "Verde Sálvia", color: "#6B8F71" },
  { id: "blush", label: "Rosa Suave", color: "#E8C5B5" },
  { id: "ivory", label: "Marfim", color: "#FAFAF2" },
  { id: "kraft", label: "Kraft Natural", color: "#C4A882" },
];
