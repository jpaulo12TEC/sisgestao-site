/** Dados legais da empresa. */
export const COMPANY = {
  legalName: "JOAO PAULO SANTANA MELO",
  cnpj: "67.668.082/0001-18",
  brand: "SisGestão",
  domain: "https://www.sistemaegestao.com.br",
  email: "sisgestao@outlook.com",
  address:
    "PC Deputado Pedro Barreto de Andrade, n. 370, Farolandia, Aracaju/SE, CEP 49030-220",
  whatsapp: "5579996101392",
  phoneDisplay: "(79) 99610-1392",
  tagline: "Tecnologia personalizada para o seu negócio",
  integrate:
    "Integre todo o seu negócio em tecnologia sustentável financeiramente",
};

export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp}`;
export const INSTAGRAM_URL = "https://instagram.com/sisgestaosoft";

export function whatsappLink(message) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
