import { useEffect } from "react";
import { COMPANY, whatsappLink } from "./company.js";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { setDocumentMeta } from "./setDocumentMeta.js";

const PAGE_TITLE = "Software em Aracaju | SisGestão";
const PAGE_DESC =
  "Empresa de software em Aracaju/SE: desenvolvimento de sistemas, sites e apps sob medida. Atendimento local e remoto no Brasil.";
const PAGE_URL = `${COMPANY.domain}/aracaju`;
const WA = whatsappLink(
  "Olá, encontrei a SisGestão em Aracaju e quero conversar sobre software sob medida.",
);

const LD_JSON = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESC,
  isPartOf: { "@id": `${COMPANY.domain}/#website` },
  about: { "@id": `${COMPANY.domain}/#localbusiness` },
  inLanguage: "pt-BR",
};

export default function AracajuPage() {
  useEffect(() => {
    setDocumentMeta({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      canonical: PAGE_URL,
    });
    window.scrollTo(0, 0);

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "ld-aracaju-webpage";
    script.textContent = JSON.stringify(LD_JSON);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <>
      <Header home={false} />
      <main className="local-page">
        <div className="container local-page__inner">
          <p className="local-page__brand">{COMPANY.brand}</p>
          <h1>Software sob medida em Aracaju</h1>
          <p className="lead local-page__lead">
            A SisGestão desenvolve sistemas de gestão, sites e apps personalizados para
            negócios em Aracaju/SE e em todo o Brasil. Tecnologia na língua da sua
            operação — da planilha e do WhatsApp solto para um fluxo que a equipe
            acompanha.
          </p>
          <div className="local-page__actions">
            <a className="btn btn-primary" href={WA} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </a>
            <a className="btn btn-ghost" href="/">
              Ver o site
            </a>
          </div>
          <address className="local-page__nap">
            <strong>{COMPANY.brand}</strong>
            <span>{COMPANY.address}</span>
            <a href={`tel:+${COMPANY.whatsapp}`}>{COMPANY.phoneDisplay}</a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            {COMPANY.mapsUrl ? (
              <a href={COMPANY.mapsUrl} target="_blank" rel="noreferrer">
                Ver no Google Maps
              </a>
            ) : null}
          </address>
        </div>
      </main>
      <Footer />
    </>
  );
}
