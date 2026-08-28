/** WhatsApp business number — Encanto Box, Coimbra */
export const WA_NUMBER = "351924698163";

export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productPriceMessage(productName: string): string {
  return `Olá Encanto Box! 🤍

Gostaria de saber o preço e disponibilidade de:

${productName}

Encontrei no vosso site e gostava de receber mais informações para encomendar.`;
}

export function productPriceLink(productName: string): string {
  return waLink(productPriceMessage(productName));
}

export const WA_MESSAGES = {
  general:
    "Olá Encanto Box! 🤍\nEncontrei-vos através do site e gostaria de saber mais sobre as Boxes disponíveis.",
  order:
    "Olá Encanto Box! 🤍\nGostaria de montar uma Box personalizada. Podem ajudar-me?",
  corporate:
    "Olá Encanto Box! 🤍\nGostaria de receber uma proposta para presentes corporativos. Podem ajudar-nos?",
  enquire:
    "Olá Encanto Box! 🤍\nGostaria de fazer uma encomenda. Podem dar-me mais informações?",
} as const;
