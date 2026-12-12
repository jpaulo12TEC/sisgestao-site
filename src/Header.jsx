import { useEffect, useState } from "react";
import { COMPANY, WHATSAPP_URL } from "./company.js";

const navItems = [
  { id: "oferta", label: "Como é o Produto?", href: "/#oferta" },
  { id: "metodo", label: "Método", href: "/#metodo" },
  { id: "cases", label: "Cases", href: "/#cases" },
  { id: "contato", label: "Parceiro", href: "/#contato" },
];

export default function Header({ home = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => {
    if (!home) return undefined;

    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [home]);

  return (
    <header
      className={`site-chrome${home ? " is-home" : ""}${isOpen ? " is-open" : ""}`}
    >
      <div className="site-chrome__bar">
        {!home ? (
          <a className="site-chrome__brand" href="/" onClick={closeMenu}>
            <img src="/brand/emblema-s.png" alt="" />
            <span>{COMPANY.brand}</span>
          </a>
        ) : (
          <>
            <span className="site-chrome__spacer" aria-hidden="true" />
            <a
              className="site-chrome__home-mark"
              href="#topo"
              data-header-mark
              aria-label={`${COMPANY.brand} — início`}
              tabIndex={-1}
              aria-hidden="true"
              onClick={closeMenu}
            >
              <img src="/brand/emblema-s.png" alt="" />
            </a>
          </>
        )}

        <div className="site-chrome__tools">
          <a
            className="site-chrome__wa-chip"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            WhatsApp
          </a>
          <button
            className="site-chrome__burger"
            type="button"
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="site-chrome__burger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <button
          type="button"
          className="site-chrome__scrim"
          aria-label="Fechar menu"
          tabIndex={isOpen ? 0 : -1}
          onClick={closeMenu}
        />

        <nav className="site-chrome__menu" id="site-menu" aria-label="Navegação principal">
          <p className="site-chrome__menu-brand" aria-hidden="true">
            <img src="/brand/emblema-s.png" alt="" />
            <span>{COMPANY.brand}</span>
          </p>
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              style={{ "--nav-i": index }}
              aria-current={active === item.id ? "page" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            className="site-chrome__wa"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            style={{ "--nav-i": navItems.length }}
            onClick={closeMenu}
          >
            <span className="site-chrome__wa-label--desk">WhatsApp</span>
            <span className="site-chrome__wa-label--mobile">Falar no WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
