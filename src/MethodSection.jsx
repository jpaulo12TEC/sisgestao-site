import { useEffect, useRef, useState } from "react";

/* Fotos Unsplash exclusivas desta seção (não reutilizadas no pitch/cases). */
const STEPS = [
  {
    n: "01",
    title: "Escuta",
    body: "Entrevista com quem vive a operação: onde trava, o que precisa ser medido e quem usa o sistema no dia a dia.",
    image: "/method/01-escuta.jpg",
    caption: "Entrevista de operação",
  },
  {
    n: "02",
    title: "Desenho",
    body: "Mapeamos o fluxo e as regras com você. Sem pacote genérico — o software nasce da sua rotina.",
    image: "/method/02-desenho.jpg",
    caption: "Fluxo com você",
  },
  {
    n: "03",
    title: "Construção",
    body: "Entregamos em ciclos curtos, com ambiente de teste e ajustes até a operação reconhecer o próprio processo.",
    image: "/method/03-construcao.jpg",
    caption: "Mostrar · ajustar",
  },
  {
    n: "04",
    title: "Virada de chave",
    body: "Implantamos, treinamos a equipe e seguimos perto. Operation as a Software: a tecnologia acompanha o negócio.",
    image: "/method/04-virada.jpg",
    caption: "Operação no ar",
  },
];

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x) => Math.min(1, Math.max(0, x));

export default function MethodSection() {
  const [step, setStep] = useState(0);
  const [artIn, setArtIn] = useState(false);
  const headRef = useRef(null);
  const freezeRef = useRef(null);
  const scrollerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setArtIn(true);
      setStep(STEPS.length - 1);
      return undefined;
    }

    let frame = 0;
    let artLatched = false;
    let lastStep = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const freeze = freezeRef.current;
      const scroller = scrollerRef.current;

      const head = headRef.current;
      if (head) {
        const approach = (vh - head.getBoundingClientRect().top) / vh;
        head.querySelectorAll("[data-method-frag]").forEach((el) => {
          const k = Number(el.dataset.methodFrag);
          const enter = ease(clamp01((approach - 0.02 - k * 0.05) / 0.28));
          el.style.opacity = enter.toFixed(3);
          el.style.transform = `translate3d(0, ${((1 - enter) * 16).toFixed(1)}px, 0)`;
        });
      }

      if (freeze && scroller) {
        const freezeTop = freeze.getBoundingClientRect().top;
        const scrollerTop = scroller.getBoundingClientRect().top;
        const opening = freezeTop < vh * 0.55 || scrollerTop < vh * 0.88;
        if (!artLatched && opening) artLatched = true;
        if (artLatched && freezeTop > vh * 0.98 && scrollerTop > vh * 0.98) {
          artLatched = false;
        }
        setArtIn((prev) => (prev === artLatched ? prev : artLatched));

        /*
          Progresso só nas 4 etapas. O hold pós-04 (method-track__after)
          mantém a etapa 4 até acabar — Cases ainda não entrou.
        */
        const after = scroller.querySelector(".method-track__after");
        const afterH = after?.offsetHeight || 0;
        const stepPinRange = Math.max(
          1,
          scroller.offsetHeight - freeze.offsetHeight - afterH,
        );
        const pinned = Math.max(0, freezeTop - scrollerTop);
        let p = clamp01(pinned / stepPinRange);
        if (pinned >= stepPinRange) p = 1;
        const active = Math.min(
          STEPS.length - 1,
          Math.floor(p * STEPS.length * 0.999),
        );
        if (active !== lastStep) {
          lastStep = active;
          setStep(active);
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = STEPS[step] ?? STEPS[0];

  return (
    <section className="section method" id="metodo" data-story>
      <div className="container method-shell">
        <div className="method-scroller" ref={scrollerRef}>
          <div
            className={`method-freeze${artIn ? " is-art-in" : ""}`}
            data-step={step}
            style={{ "--method-step": step }}
            ref={freezeRef}
          >
            <header className="method-head" ref={headRef}>
              <p className="method-head__brand" data-method-frag="0">
                Método SisGestão
              </p>
              <h2 data-method-frag="1">Da escuta à virada de chave.</h2>
              <p className="lead" data-method-frag="2">
                Quatro etapas claras. Você acompanha cada ciclo até a operação
                rodar no sistema novo.
              </p>
            </header>

            <div className="method-pin">
              <div className="method-visual">
                <div className="method-frames" aria-hidden="true">
                  {STEPS.map((item, i) => (
                    <img
                      key={item.image}
                      src={item.image}
                      alt=""
                      className={i === step ? "is-on" : ""}
                    />
                  ))}
                </div>
                <p className="method-caption">
                  <span className="method-caption__n">{active.n}</span>
                  <span className="method-caption__title">{active.title}</span>
                  <span className="method-caption__hint">{active.caption}</span>
                </p>
              </div>

              <div className="method-step-copy" aria-live="polite">
                <div className="method-pulse" aria-hidden="true">
                  {STEPS.map((item, i) => (
                    <span
                      key={item.title}
                      className={
                        i < step ? "is-done" : i === step ? "is-active" : ""
                      }
                    />
                  ))}
                </div>

                <span className="step-n">{active.n}</span>
                <h3>{active.title}</h3>
                <p>{active.body}</p>
              </div>
            </div>
          </div>

          <ol className="method-track" aria-hidden="true">
            {STEPS.map((item, i) => (
              <li key={item.title} className={i === step ? "is-active" : ""} />
            ))}
            <li className="method-track__after" />
          </ol>
        </div>
      </div>
    </section>
  );
}
