import { useEffect } from "react";
import { COMPANY } from "./company.js";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { setDocumentMeta } from "./setDocumentMeta.js";

export default function LegalPageLayout({ title, children }) {
  useEffect(() => {
    setDocumentMeta({
      title: `${title} | ${COMPANY.brand}`,
    });
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <>
      <Header home={false} />
      <main className="legal-page">
        <div className="container legal-content">
          <h1>{title}</h1>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
