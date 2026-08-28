/** Imagens oficiais Encanto Box (Instagram / marca) */

export const brandImages = {
  logo: "/images/brand/logo.png",
  og: "/og-image.jpg",
  favicon32: "/favicon-32.png",
  appleTouch: "/apple-touch-icon.png",
} as const;

export const galleryImages = {
  boxCafeKiwi: {
    src: "/images/products/box-cafe-kiwi.jpg",
    alt: "Box de pequeno-almoço Encanto Box com uvas, kiwi e pão artesanal",
  },
  boxEncantoMimo: {
    src: "/images/products/box-encanto-mimo.jpg",
    alt: "Encanto Mimo — Box com Licor Beirão, caneca e café Delta",
  },
  boxCafeCroissant: {
    src: "/images/products/box-cafe-croissant.jpg",
    alt: "Box Encanto Box com croissant, uvas e compota de morango",
  },
  boxPresenteMateus: {
    src: "/images/products/box-presente-mateus.jpg",
    alt: "Box presente com Mateus Rosé, Lindt, Nutella e café Delta",
  },
  boxLacoVerde: {
    src: "/images/products/box-laco-verde.jpg",
    alt: "Box Encanto Box embrulhada com laço verde e uvas frescas",
  },
  boxLacoBranco: {
    src: "/images/products/box-laco-branco.jpg",
    alt: "Box presente Encanto Box com laço branco e balão rosa-dourado",
  },
  boxCafeCerejas: {
    src: "/images/products/box-cafe-cerejas.jpg",
    alt: "Box de pequeno-almoço com uvas, cerejas, pastéis e café Delta",
  },
  boxCelofaneVerde: {
    src: "/images/products/box-celofane-verde.jpg",
    alt: "Box Encanto Box em celofane com laço verde e flores",
  },
  cookiesArtesanais: {
    src: "/images/products/cookies-artesanais.jpg",
    alt: "Cookies artesanais Encanto Box a arrefecer na grelha",
  },
  boxPresenteBalao: {
    src: "/images/products/box-presente-balao.jpg",
    alt: "Box presente Encanto Box com vinho, chocolates e balão",
  },
} as const;

export const productImagePool = [
  galleryImages.boxCafeKiwi,
  galleryImages.boxEncantoMimo,
  galleryImages.boxCafeCroissant,
  galleryImages.boxPresenteMateus,
  galleryImages.boxLacoVerde,
  galleryImages.boxLacoBranco,
  galleryImages.boxCafeCerejas,
  galleryImages.boxCelofaneVerde,
  galleryImages.cookiesArtesanais,
  galleryImages.boxPresenteBalao,
] as const;
