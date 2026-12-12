import { COMPANY, INSTAGRAM_URL } from "./company.js";

export default function Footer({ embedded = false }) {
  return (
    <footer className={`footer${embedded ? " footer--embedded" : ""}`}>
      <div className="container footer-bar">
        <a className="footer-brand" href="/">
          <img src="/brand/emblema-s.png" alt="" />
          <span>{COMPANY.brand}</span>
        </a>

        <div className="footer-bar__links">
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
