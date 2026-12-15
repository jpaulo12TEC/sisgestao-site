/** Dados legais da empresa — NAP canônico (site = GBP = assinaturas). */
export const COMPANY = {
  legalName: "JOAO PAULO SANTANA MELO",
  cnpj: "67.668.082/0001-18",
  brand: "SisGestão",
  domain: "https://www.sistemaegestao.com.br",
  email: "sisgestao@outlook.com",
  /** Endereço completo em uma linha (NAP). */
  address:
    "PC Deputado Pedro Barreto de Andrade, n. 370, Farolândia, Aracaju/SE, CEP 49030-220",
  streetAddress: "PC Deputado Pedro Barreto de Andrade, n. 370, Farolândia",
  addressLocality: "Aracaju",
  addressRegion: "SE",
  postalCode: "49030-220",
  addressCountry: "BR",
  /** Linha curta para UI (cidade/UF). */
  cityLine: "Aracaju/SE",
  whatsapp: "5579996101392",
  phoneDisplay: "(79) 99610-1392",
  /** E.164 para schema / tel: */
  phoneE164: "+55-79-99610-1392",
  /** URL pública do Google Maps / GBP (share oficial). */
  mapsUrl: "https://maps.app.goo.gl/1PXnJnrBgqpuJmrLA",
  tagline: "Tecnologia personalizada para o seu negócio",
  integrate:
    "Integre todo o seu negócio em tecnologia sustentável financeiramente",
};

export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp}`;
export const INSTAGRAM_URL = "https://instagram.com/sisgestaosoft";

export function whatsappLink(message) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
