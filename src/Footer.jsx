import { COMPANY, INSTAGRAM_URL } from "./company.js";

export default function Footer({ embedded = false }) {
  return (
    <footer className={`footer${embedded ? " footer--embedded" : ""}`}>
      <div className="container footer-bar">
        <div className="footer-bar__brand-block">
          <a className="footer-brand" href="/">
            <img src="/brand/emblema-s.png" alt="" />
            <span>{COMPANY.brand}</span>
          </a>
          <p className="footer-nap">
            <span>{COMPANY.address}</span>
            <a href={`tel:+${COMPANY.whatsapp}`}>{COMPANY.phoneDisplay}</a>
          </p>
        </div>

        <div className="footer-bar__links">
          <a href="/aracaju">Aracaju</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="/privacidade">Privacidade</a>
          <a href="/termos">Termos</a>
        </div>
      </div>
    </footer>
  );
}
