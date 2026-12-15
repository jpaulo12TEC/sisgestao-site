import { useEffect, useState } from "react";
import { COMPANY, whatsappLink } from "./company.js";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import MethodSection from "./MethodSection.jsx";
import TechVeil from "./components/TechVeil.jsx";
import PrivacyPage from "./PrivacyPage.jsx";
import TermsPage from "./TermsPage.jsx";
import AracajuPage from "./AracajuPage.jsx";
import { useStoryMotion } from "./hooks/useStoryMotion.js";
import { setDocumentMeta } from "./setDocumentMeta.js";

const WA = {
  geral: whatsappLink("Olá, quero conversar com a SisGestão sobre tecnologia personalizada."),
  parceiro: whatsappLink(
    "Olá, vi os parceiros de vocês e também quero ser parceiro da SisGestão.",
  ),
};

const CASES = [
  {
    name: "INPUT",
    sector: "Varejo de tecnologia",
    image: "/cases/input-dashboard.jpg",
    imageAlt: "Painel de gestão INPUT em uso no notebook",
    hook: "O desafio nunca foi vender.",
    blurb:
      "Era organizar estoque, operação e fiscal — a dor de cabeça que travava o dia. Entregamos um sistema sob medida. Hoje os donos respiram: a casa anda sozinha, e o foco voltou para as vendas.",
  },
  {
    name: "Brilho Car",
    sector: "Oficina premium",
    image: "/cases/brilho-checkin.jpg",
    imageAlt: "Equipe na oficina registrando veículo pelo celular",
    hook: "A obra segue o carro.",
    blurb:
      "Check-in com foto na oficina, fluxo de revitalização e estoque da funilaria — o sistema fala a língua do box.",
  },
  {
    name: "Gi Modas",
    sector: "Moda feminina",
    image: "/cases/ui-ecommerce.png",
    imageAlt: "Vitrine digital Gi Modas — catálogo e loja",
    hook: "A vitrine é da boutique.",
    blurb:
      "Catálogo, venda e painel no celular com a cara da marca — moda feminina, não template de e-commerce.",
  },
  {
    name: "SuaVenda",
    sector: "PDV / buffet",
    image: "/cases/suavenda-buffet.jpg",
    imageAlt: "Balcão de buffet onde o PDV SuaVenda opera",
    hook: "Caixa que pesa com a operação.",
    blurb:
      "PDV no balcão, inclusive por peso — montado para o buffet, não para um supermercado genérico.",
  },
  {
    name: "Estoque e Benefício",
    sector: "Gestão de estoque",
    image: "/cases/ui-gestao.png",
    imageAlt: "Dashboard de gestão de estoque sob medida",
    hook: "Mínimo, entrada e saída do seu jeito.",
    blurb:
      "Controle de produtos e alertas desenhados na rotina do cliente — sem forçar o processo no pacote pronto.",
  },
];

function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    function onPopState() {
      setPathname(window.location.pathname);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return pathname;
}

function HomePage() {
  useStoryMotion();

  useEffect(() => {
    setDocumentMeta({
      title: "SisGestão | Software sob medida em Aracaju",
      description:
        "SisGestão em Aracaju/SE: sistemas, sites e apps sob medida. Tecnologia personalizada da operação ao digital — atendimento local e remoto no Brasil.",
      canonical: `${COMPANY.domain}/`,
    });
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header home />
      <main id="conteudo">
        <section className="hero-story" id="topo" aria-label="Apresentação" data-story>
          <div className="hero-story__track" data-hero-track>
            <div className="hero-story__sticky">
              <img
                className="hero-story__photo"
                src="/brand/workplace-editorial.jpg"
                alt="Equipe em escritório moderno trabalhando em sistemas de gestão"
                data-hero-photo
              />
              <div className="hero-story__veil" aria-hidden="true" />
              <div className="hero-story__progress" aria-hidden="true">
                <span />
              </div>
              <div className="hero-story__copy">
                <p className="hero-story__opening" data-hero-opening aria-hidden="true">
                  Tecnologia personalizada
                  <span className="hero-story__break">
                    para o seu <em>negócio</em>
                  </span>
                </p>

                <div className="hero-story__mast">
                  <div className="hero-story__brand" data-hero-brand>
                    <img src="/brand/emblema-s.png" alt="" data-hero-emblem />
                    <span data-hero-wordmark>{COMPANY.brand}</span>
                  </div>
                  <p className="hero-story__kicker" data-hero-frag>
                    Operation as a Software
                  </p>
                </div>

                <h1 data-hero-frag>
                  Integre todo o seu negócio em tecnologia
                  <em> sustentável financeiramente</em>
                </h1>

                <div className="hero-story__meta" data-hero-frag>
                  <p className="hero-story__lead">
                    Sistemas, sites e apps sob medida.
                  </p>
                </div>

                <div className="hero-story__actions" data-hero-frag>
                  <a className="btn btn-primary" href={WA.geral} target="_blank" rel="noreferrer">
                    Falar no WhatsApp
                  </a>
                  <a className="btn btn-ghost btn-ghost--light" href="#cases">
                    Ver cases
                  </a>
                </div>

                <p className="hero-story__scroll-hint" data-hero-scroll-hint aria-hidden="true">
                  <span />
                  Deslize
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pitch-story" id="oaas" data-story aria-label="Operation as a Software">
          <div className="pitch-story__track" data-pitch-track>
            <div className="pitch-story__sticky">
              <div className="container pitch-story__stage" data-pitch-stage>
                <div className="pitch-story__mast" data-pitch-mast>
                  <div
                    className="pitch-story__brand"
                    data-pitch-brand
                    aria-label={`${COMPANY.brand} — Operation as a Software`}
                  >
                    <div className="pitch-story__brand-oaas" data-pitch-oaas>
                      <span data-pitch-brand-line>Operation</span>
                      <span data-pitch-brand-line>as a Software</span>
                    </div>
                    <div className="pitch-story__brand-mark" data-pitch-mark aria-hidden="true">
                      <img src="/brand/emblema-s.png" alt="" />
                      <span>{COMPANY.brand}</span>
                    </div>
                  </div>

                  <div className="pitch-story__intro" data-pitch-intro>
                    <h2 className="pitch-story__title">
                      <span data-pitch-word>O mercado mudou.</span>{" "}
                      <span data-pitch-word>
                        O sistema genérico não acompanha a sua operação.
                      </span>
                    </h2>
                    <p className="pitch-story__lead" data-pitch-line>
                      Software na língua do negócio.
                    </p>
                  </div>

                  <div className="pitch-story__chapters" data-pitch-chapters aria-live="polite">
                    <article className="pitch-chapter is-on" data-pitch-chapter>
                      <p className="pitch-chapter__n">01</p>
                      <h3>Sob medida, não template</h3>
                      <p>Fluxos, papéis e regras nascem da sua rotina.</p>
                    </article>
                    <article className="pitch-chapter" data-pitch-chapter>
                      <p className="pitch-chapter__n">02</p>
                      <h3>OaaS de verdade</h3>
                      <p>
                        Entrega contínua, suporte próximo e evolução com o
                        negócio.
                      </p>
                    </article>
                    <article className="pitch-chapter" data-pitch-chapter>
                      <p className="pitch-chapter__n">03</p>
                      <h3>Web e mobile</h3>
                      <p>
                        Sistemas, sites e apps no mesmo ecossistema de produto.
                      </p>
                    </article>
                  </div>

                  <div className="pitch-story__rail" aria-hidden="true">
                    <span />
                  </div>
                </div>

                <div className="pitch-story__visual" data-pitch-visual aria-hidden="true">
                  <div className="pitch-story__frames">
                    <img
                      data-pitch-frame
                      className="is-on"
                      src="/oaas/sob-medida.jpg"
                      alt=""
                    />
                    <img data-pitch-frame src="/oaas/continuo.jpg" alt="" />
                    <img data-pitch-frame src="/oaas/web-mobile.jpg" alt="" />
                  </div>
                  <p className="pitch-story__visual-caption" data-pitch-caption>
                    Sob medida
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="tech-band">
          <div className="tech-atmosphere" aria-hidden="true">
            <TechVeil />
          </div>

        <section
          className="surfaces"
          id="oferta"
          data-story
          aria-label="Como é o Produto?"
        >
          <div className="surfaces__track" data-surfaces-track>
            <div className="surfaces__sticky">
              <div className="container surfaces__shell">
                <div className="surfaces__intro">
                  <p className="kicker" data-surface-exit="0">
                    Como é o Produto?
                  </p>
                  <h2
                    className="surfaces__triad"
                    aria-label="Operação digitalizada, Mídias e Redes Sociais, Integração e controle"
                    data-surface-exit="1"
                  >
                    <button type="button" className="is-on" data-surface-tab="0">
                      Operação digitalizada
                    </button>
                    <span className="surfaces__triad-rule" aria-hidden="true" />
                    <button type="button" data-surface-tab="1">
                      Mídias e Redes Sociais
                    </button>
                    <span className="surfaces__triad-rule" aria-hidden="true" />
                    <button type="button" data-surface-tab="2">
                      Integração e controle
                    </button>
                  </h2>
                  <div className="surfaces__rail" aria-hidden="true" data-surface-exit="2">
                    <span />
                  </div>
                </div>

                <div className="surfaces__stage" aria-live="polite" data-surface-exit="3">
                  <article className="surface-card is-on" data-surface-card>
                    <figure className="surface-card__media">
                      <img
                        src="/cases/brilho-checkin.jpg"
                        alt="Operação real: check-in na oficina pelo celular"
                      />
                    </figure>
                    <div className="surface-card__copy">
                      <p className="surface__verb">Operação digitalizada</p>
                      <h3>Da planilha e do WhatsApp solto para um fluxo que a equipe acompanha.</h3>
                      <p>
                        Painel, PDV, estoque e CRM no mesmo ritmo da sua operação —
                        pedidos, status e estoque deixam de viver em conversas
                        perdidas. A integração com WhatsApp transforma a conversa
                        em processo: o cliente fala, o sistema registra, a equipe
                        executa.
                      </p>
                      <p
                        className="surface__proof surface__proof--ops"
                        aria-label="Tipos de operação"
                      >
                        <span className="surface__ops">
                          <span>Estoque</span>
                          <span>CRM</span>
                          <span>Atendimento</span>
                          <span>Operacional Serviço</span>
                          <span>Operacional Engenharia</span>
                        </span>
                      </p>
                    </div>
                  </article>

                  <article className="surface-card" data-surface-card>
                    <figure className="surface-card__media">
                      <img
                        src="/oaas/aparecer.jpg"
                        alt="Presença digital da marca na vitrine"
                      />
                    </figure>
                    <div className="surface-card__copy">
                      <p className="surface__verb">Mídias e Redes Sociais</p>
                      <h3>Sua marca no feed, no site e na conversa — com a operação por trás.</h3>
                      <p>
                        Instagram com integração, Facebook, TikTok, sites e landing
                        pages feitos para atrair, explicar e converter. Não é
                        vitrine decorativa: o lead entra na rede social e segue no
                        mesmo fluxo operacional — do interesse ao atendimento,
                        sem perder o fio.
                      </p>
                      <p className="surface__proof surface__proof--channels">
                        <span
                          className="surface__channels"
                          aria-label="Instagram, WhatsApp, Facebook e TikTok"
                        >
                          <span className="surface__channel surface__channel--instagram" title="Instagram">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <defs>
                                <radialGradient
                                  id="ig-grad"
                                  cx="30%"
                                  cy="107%"
                                  r="150%"
                                >
                                  <stop offset="0%" stopColor="#fdf497" />
                                  <stop offset="5%" stopColor="#fdf497" />
                                  <stop offset="45%" stopColor="#fd5949" />
                                  <stop offset="60%" stopColor="#d6249f" />
                                  <stop offset="90%" stopColor="#285AEB" />
                                </radialGradient>
                              </defs>
                              <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
                              <path
                                fill="#fff"
                                d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.92A3.12 3.12 0 1 1 12 8.88a3.12 3.12 0 0 1 0 6.24Zm5.1-8.28a1.14 1.14 0 1 1-2.28 0 1.14 1.14 0 0 1 2.28 0Z"
                              />
                              <path
                                fill="none"
                                stroke="#fff"
                                strokeWidth="1.7"
                                d="M7.2 3.6h9.6A3.6 3.6 0 0 1 20.4 7.2v9.6a3.6 3.6 0 0 1-3.6 3.6H7.2A3.6 3.6 0 0 1 3.6 16.8V7.2A3.6 3.6 0 0 1 7.2 3.6Z"
                              />
                            </svg>
                          </span>
                          <span className="surface__channel surface__channel--whatsapp" title="WhatsApp">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="12" cy="12" r="12" fill="#25D366" />
                              <path
                                fill="#fff"
                                d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
                              />
                            </svg>
                          </span>
                          <span className="surface__channel surface__channel--facebook" title="Facebook">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="12" cy="12" r="12" fill="#1877F2" />
                              <path
                                fill="#fff"
                                d="M16.67 15.5 17.2 12h-3.12v-2.27c0-.96.47-1.89 1.97-1.89h1.53V4.89S16.2 4.5 14.7 4.5c-3.13 0-5.18 1.9-5.18 5.33V12H6.56v3.5h2.96V22.5c.59.09 1.2.14 1.82.14s1.23-.05 1.82-.14V15.5h2.51Z"
                              />
                            </svg>
                          </span>
                          <span className="surface__channel surface__channel--tiktok" title="TikTok">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="12" cy="12" r="12" fill="#010101" />
                              <path
                                fill="#25F4EE"
                                d="M16.8 8.35a3.55 3.55 0 0 1-2.05-3.12h-1.9v9.4a2 2 0 1 1-1.4-1.9V10.3a3.95 3.95 0 1 0 3.45 3.9V9.9a5.4 5.4 0 0 0 2.9.84V8.7c-.34 0-.68-.12-1-.35Z"
                                transform="translate(-0.7 0.35)"
                              />
                              <path
                                fill="#FE2C55"
                                d="M16.8 8.35a3.55 3.55 0 0 1-2.05-3.12h-1.9v9.4a2 2 0 1 1-1.4-1.9V10.3a3.95 3.95 0 1 0 3.45 3.9V9.9a5.4 5.4 0 0 0 2.9.84V8.7c-.34 0-.68-.12-1-.35Z"
                                transform="translate(0.7 -0.35)"
                              />
                              <path
                                fill="#fff"
                                d="M16.8 8.35a3.55 3.55 0 0 1-2.05-3.12h-1.9v9.4a2 2 0 1 1-1.4-1.9V10.3a3.95 3.95 0 1 0 3.45 3.9V9.9a5.4 5.4 0 0 0 2.9.84V8.7c-.34 0-.68-.12-1-.35Z"
                              />
                            </svg>
                          </span>
                        </span>
                      </p>
                    </div>
                  </article>

                  <article className="surface-card" data-surface-card>
                    <figure className="surface-card__media">
                      <img
                        src="/oaas/levar.jpg"
                        alt="Integração completa na palma da mão"
                      />
                    </figure>
                    <div className="surface-card__copy">
                      <p className="surface__verb">Integração e controle</p>
                      <h3>Vender, atender e decidir com a empresa inteira no bolso.</h3>
                      <p>
                        App ou PWA com a operação integrada de ponta a ponta:
                        estoque, pedidos, clientes e status no mesmo lugar —
                        no balcão ou em campo. Você enxerga o que está em aberto,
                        quem responde e o que falta fechar, sem depender de
                        planilha paralela.
                      </p>
                      <p className="surface__proof">
                        Painel mobile — espaço do cliente no bolso
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <MethodSection />
        </div>

        <section
          className="cases-gallery"
          id="cases"
          data-story
          style={{ "--cases-count": CASES.length }}
          aria-label="Cases"
        >
          <div className="cases-gallery__track" data-cases-track>
            <div className="cases-gallery__sticky">
              <div className="cases-gallery__head" data-cases-head>
                <div className="cases-gallery__head-inner">
                  <p className="cases-gallery__title">Nossos parceiros</p>
                  <div className="cases-gallery__meter" aria-hidden="true">
                    <span data-cases-progress />
                  </div>
                </div>
              </div>

              <div className="cases-gallery__viewport" data-cases-viewport>
                <div className="cases-gallery__rail" data-cases-rail>
                  {CASES.map((item, i) => (
                    <article
                      key={item.name}
                      className="cases-card"
                      data-cases-card
                      style={{ "--card-i": i }}
                    >
                      <figure className="cases-card__media">
                        <img src={item.image} alt={item.imageAlt} />
                      </figure>
                      <div className="cases-card__copy">
                        <span className="cases-card__sector">{item.sector}</span>
                        <div className="cases-card__row">
                          <h3>{item.name}</h3>
                          {item.badge ? (
                            <span className="case-badge">{item.badge}</span>
                          ) : null}
                        </div>
                        <p className="cases-card__hook">{item.hook}</p>
                        {item.blurb ? (
                          <p className="cases-card__blurb">{item.blurb}</p>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <a
                className="cases-gallery__up"
                href="#metodo"
                data-cases-up
                aria-hidden="true"
                tabIndex={-1}
              >
                <span aria-hidden="true" />
                Ir para cima
              </a>

              <a
                className="cases-gallery__down"
                href="#contato"
                data-cases-down
                aria-hidden="true"
                tabIndex={-1}
              >
                Ir para baixo
                <span aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section
          className="closing"
          id="contato"
          data-story
          aria-label="Seja parceiro"
        >
          <div className="closing__atmosphere" aria-hidden="true">
            <img
              className="closing__mark"
              src="/brand/emblema-s.png"
              alt=""
            />
            <span className="closing__ring closing__ring--lg" />
            <span className="closing__ring closing__ring--sm" />
            <span className="closing__beam" />
            <span className="closing__grid" />
          </div>

          <div className="closing__stage">
            <div className="container closing__lead">
              <h2>Sua empresa merece tecnologia</h2>
              <p className="lead">
                Software na língua da sua operação. Vamos desenhar com você.
              </p>
              <div className="closing__actions">
                <a
                  className="btn btn-primary"
                  href={WA.parceiro}
                  target="_blank"
                  rel="noreferrer"
                >
                  Quero ser parceiro
                </a>
                <a
                  className="btn btn-ghost btn-ghost--light"
                  href={WA.geral}
                  target="_blank"
                  rel="noreferrer"
                >
                  Só quero conversar
                </a>
              </div>
              <p className="closing__meta">
                {COMPANY.cityLine}
                <span aria-hidden="true"> · </span>
                {COMPANY.phoneDisplay}
                <span aria-hidden="true"> · </span>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </p>
            </div>

            <Footer embedded />
          </div>
        </section>
      </main>
    </>
  );
}

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const pathname = normalizePath(usePathname());

  if (pathname === "/privacidade") {
    return <PrivacyPage />;
  }

  if (pathname === "/termos") {
    return <TermsPage />;
  }

  if (pathname === "/aracaju") {
    return <AracajuPage />;
  }

  return <HomePage />;
}
