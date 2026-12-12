import { useEffect } from "react";

/**
 * Scroll storytelling: hero, pitch OaaS, oferta, cases horizontal, parallax, contact.
 * Hold zones largas = texto legível sem caçar o ponto exato.
 * Root esperado: #conteudo
 */
export function useStoryMotion() {
  useEffect(() => {
    const root = document.getElementById("conteudo");
    if (!root) return undefined;

    const nodes = Array.from(root.querySelectorAll("[data-reveal]"));
    const stories = Array.from(root.querySelectorAll("[data-story]"));
    const parallaxNodes = Array.from(root.querySelectorAll("[data-parallax]"));
    const contactSticky = root.querySelector("[data-contact-sticky]");
    const contactFrags = contactSticky
      ? Array.from(contactSticky.querySelectorAll("[data-contact-frag]"))
      : [];
    const heroTrack = root.querySelector("[data-hero-track]");
    const heroSticky = heroTrack?.querySelector(".hero-story__sticky");
    const heroOpening = heroTrack?.querySelector("[data-hero-opening]");
    const heroBrand = heroTrack?.querySelector("[data-hero-brand]");
    const heroWordmark = heroTrack?.querySelector("[data-hero-wordmark]");
    const heroEmblem = heroTrack?.querySelector("[data-hero-emblem]");
    const headerMark = document.querySelector("[data-header-mark]");
    const heroFrags = heroTrack
      ? Array.from(heroTrack.querySelectorAll("[data-hero-frag]"))
      : [];
    const heroPhoto = heroTrack?.querySelector("[data-hero-photo]");
    let heroBrandCenterY = null;
    let heroBrandHeaderY = null;
    let heroBrandHeaderScale = null;
    const heroProgress = heroTrack?.querySelector(".hero-story__progress");
    const heroScrollHint = heroTrack?.querySelector("[data-hero-scroll-hint]");
    let pitchMarkBigScale = null;
    const narrowMq = window.matchMedia("(max-width: 900px)");
    let narrow = narrowMq.matches;
    const onNarrowChange = (event) => {
      narrow = event.matches;
      heroBrandCenterY = null;
      heroBrandHeaderY = null;
      heroBrandHeaderScale = null;
      pitchMarkBigScale = null;
      casesTrackHeightSet = "";
    };
    if (narrowMq.addEventListener) narrowMq.addEventListener("change", onNarrowChange);
    else narrowMq.addListener?.(onNarrowChange);
    const pitchTrack = root.querySelector("[data-pitch-track]");
    const pitchSection = pitchTrack?.closest(".pitch-story");
    const pitchStage = pitchTrack?.querySelector("[data-pitch-stage]");
    const pitchBrand = pitchTrack?.querySelector("[data-pitch-brand]");
    const pitchOaas = pitchTrack?.querySelector("[data-pitch-oaas]");
    const pitchMark = pitchTrack?.querySelector("[data-pitch-mark]");
    const pitchBrandLines = pitchTrack
      ? Array.from(pitchTrack.querySelectorAll("[data-pitch-brand-line]"))
      : [];
    const pitchWords = pitchTrack
      ? Array.from(pitchTrack.querySelectorAll("[data-pitch-word]"))
      : [];
    const pitchLines = pitchTrack
      ? Array.from(pitchTrack.querySelectorAll("[data-pitch-line]"))
      : [];
    const pitchIntro = pitchTrack?.querySelector("[data-pitch-intro]");
    const pitchChapters = pitchTrack
      ? Array.from(pitchTrack.querySelectorAll("[data-pitch-chapter]"))
      : [];
    const pitchVisual = pitchTrack?.querySelector("[data-pitch-visual]");
    const pitchFrames = pitchTrack
      ? Array.from(pitchTrack.querySelectorAll("[data-pitch-frame]"))
      : [];
    const pitchCaption = pitchTrack?.querySelector("[data-pitch-caption]");
    const pitchCaptions = ["Sob medida", "OaaS contínuo", "Web e mobile"];
    const surfacesTrack = root.querySelector("[data-surfaces-track]");
    const surfacesSticky = surfacesTrack?.querySelector(".surfaces__sticky");
    const surfaceCards = surfacesTrack
      ? Array.from(surfacesTrack.querySelectorAll("[data-surface-card]"))
      : [];
    const surfaceTabs = surfacesTrack
      ? Array.from(surfacesTrack.querySelectorAll("[data-surface-tab]"))
      : [];
    const surfaceExitNodes = surfacesTrack
      ? Array.from(surfacesTrack.querySelectorAll("[data-surface-exit]")).sort(
          (a, b) =>
            Number(a.dataset.surfaceExit) - Number(b.dataset.surfaceExit),
        )
      : [];
    const surfaceTriadRules = surfacesTrack
      ? Array.from(surfacesTrack.querySelectorAll(".surfaces__triad-rule"))
      : [];
    const surfaceCardPieces = surfaceCards.map((card) => {
      const pieces = [];
      const media = card.querySelector(".surface-card__media");
      const verb = card.querySelector(".surface__verb");
      const title = card.querySelector("h3");
      const body = Array.from(
        card.querySelectorAll(".surface-card__copy > p"),
      ).find(
        (p) =>
          !p.classList.contains("surface__verb") &&
          !p.classList.contains("surface__proof"),
      );
      const ops = Array.from(card.querySelectorAll(".surface__ops > span"));
      const channels = Array.from(card.querySelectorAll(".surface__channel"));
      const proofPlain = card.querySelector(
        ".surface__proof:not(.surface__proof--ops):not(.surface__proof--channels)",
      );
      if (media) pieces.push(media);
      if (verb) pieces.push(verb);
      if (title) pieces.push(title);
      if (body) pieces.push(body);
      if (ops.length) pieces.push(...ops);
      else if (channels.length) pieces.push(...channels);
      else if (proofPlain) pieces.push(proofPlain);
      return pieces;
    });
    const casesTrack = root.querySelector("[data-cases-track]");
    const casesSection = casesTrack?.closest(".cases-gallery");
    const casesRail = casesTrack?.querySelector("[data-cases-rail]");
    const casesViewport = casesTrack?.querySelector("[data-cases-viewport]");
    const casesCards = casesTrack
      ? Array.from(casesTrack.querySelectorAll("[data-cases-card]"))
      : [];
    const casesProgress = casesTrack?.querySelector("[data-cases-progress]");
    const casesDown = casesTrack?.querySelector("[data-cases-down]");
    const casesUp = casesTrack?.querySelector("[data-cases-up]");
    const techBand = root.querySelector(".tech-band");
    /* Latches: ritmo dos cards em vh reais, igual ao título — sem comprimir no fim */
    let casesTitleUnlockY = null;
    let casesCardsUnlockY = null;
    let casesCoverLatched = false;
    let casesTrackHeightSet = "";
    let casesLastScrollY = window.scrollY;
    let casesScrollDir = "down";

    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    const clamp01 = (x) => Math.min(1, Math.max(0, x));

    /** Platô largo: sobe cedo, fica 1 no meio, desce tarde */
    const softPresence = (local, rise = 0.22, fall = 0.78) => {
      if (local < -0.2) return 0;
      if (local > 1.2) return 0;
      if (local < rise) return ease(clamp01(local / rise));
      if (local < fall) return 1;
      return 1 - ease(clamp01((local - fall) / Math.max(0.01, 1.05 - fall)));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((n) => n.classList.add("is-in"));
      stories.forEach((s) => s.classList.add("is-active"));
      if (heroTrack) heroTrack.style.setProperty("--hero-p", "1");
      if (heroOpening) {
        heroOpening.style.opacity = "0";
        heroOpening.style.visibility = "hidden";
      }
      if (heroBrand) {
        heroBrand.style.opacity = "0";
        heroBrand.style.visibility = "hidden";
        heroBrand.style.transform = "none";
        heroBrand.style.filter = "";
      }
      if (heroWordmark) {
        heroWordmark.style.opacity = "0";
        heroWordmark.style.visibility = "hidden";
      }
      if (headerMark) {
        headerMark.classList.add("is-on");
        headerMark.setAttribute("aria-hidden", "false");
        headerMark.tabIndex = 0;
      }
      if (heroProgress) heroProgress.classList.add("is-on");
      if (pitchTrack) pitchTrack.style.setProperty("--pitch-p", "1");
      if (pitchStage) pitchStage.style.setProperty("--pitch-split", "1");
      if (pitchSection) {
        pitchSection.classList.add("is-split");
        pitchSection.style.setProperty("--pitch-split", "1");
        pitchSection.style.setProperty("--brand-morph", "1");
      }
      if (pitchBrand) pitchBrand.style.setProperty("--brand-morph", "1");
      if (pitchOaas) {
        pitchOaas.style.opacity = "0";
        pitchOaas.style.visibility = "hidden";
      }
      if (pitchMark) {
        pitchMark.style.opacity = "1";
        pitchMark.style.transform = "none";
        pitchMark.style.filter = "";
        pitchMark.setAttribute("aria-hidden", "false");
      }
      if (surfacesTrack) {
        surfacesTrack.style.setProperty("--surfaces-p", "1");
        surfacesTrack.style.setProperty("--surfaces-exit", "0");
        surfacesTrack.style.setProperty("--surfaces-veil", "1");
      }
      if (techBand) techBand.style.setProperty("--surfaces-veil", "1");
      if (casesSection) {
        casesSection.style.setProperty("--cases-p", "1");
        casesSection.style.setProperty("--cases-title-in", "1");
        casesSection.style.setProperty("--cases-title-dock", "1");
      }
      if (casesRail) casesRail.style.transform = "none";
      if (casesViewport) {
        casesViewport.style.opacity = "1";
        casesViewport.style.transform = "none";
        casesViewport.style.visibility = "visible";
      }
      casesCards.forEach((card, i) => {
        card.classList.toggle("is-focus", i === 0);
        card.style.opacity = "1";
        card.style.transform = "none";
      });
      surfaceExitNodes.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
        el.style.visibility = "";
      });
      surfaceTabs.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
      });
      surfaceTriadRules.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
      });
      surfaceCardPieces.forEach((pieces) => {
        pieces.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
          el.style.filter = "none";
        });
      });
      pitchFrames.forEach((frame, i) => frame.classList.toggle("is-on", i === 0));
      pitchChapters.forEach((ch, i) => ch.classList.toggle("is-on", i === 0));
      if (pitchCaption) pitchCaption.textContent = pitchCaptions[0];
      heroFrags.forEach((frag) => {
        frag.style.opacity = "1";
        frag.style.transform = "none";
        frag.style.filter = "";
      });
      pitchBrandLines.forEach((line) => {
        line.style.opacity = "1";
        line.style.transform = "none";
        line.style.filter = "";
      });
      pitchWords.forEach((w) => {
        w.style.opacity = "1";
        w.style.transform = "none";
        w.style.filter = "";
      });
      pitchLines.forEach((l) => {
        l.style.opacity = "1";
        l.style.transform = "none";
      });
      if (pitchIntro) {
        pitchIntro.style.opacity = "1";
        pitchIntro.style.transform = "none";
        pitchIntro.style.filter = "";
      }
      if (pitchVisual) {
        pitchVisual.style.opacity = "1";
        pitchVisual.style.transform = "none";
        pitchVisual.style.filter = "";
        pitchVisual.style.visibility = "visible";
      }
      surfaceCards.forEach((card, i) => card.classList.toggle("is-on", i === 0));
      surfaceTabs.forEach((tab, i) => tab.classList.toggle("is-on", i === 0));
      return undefined;
    }

    const reveal = (el) => {
      el.classList.add("is-in");
    };

    const alreadyVisible = (el) => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      return r.top < vh * 0.78 && r.bottom > 40 && r.top > -100;
    };

    nodes.forEach((n) => {
      if (alreadyVisible(n)) reveal(n);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.add("story-armed");
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" },
    );

    nodes.forEach((n) => {
      if (!n.classList.contains("is-in")) io.observe(n);
    });

    const storyIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-active", entry.isIntersecting);
        }
      },
      { threshold: 0.22, rootMargin: "-8% 0px -18% 0px" },
    );
    stories.forEach((s) => storyIo.observe(s));

    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - casesLastScrollY;
      if (dy > 2) casesScrollDir = "down";
      else if (dy < -2) casesScrollDir = "up";
      casesLastScrollY = y;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight || 1;

        for (const el of parallaxNodes) {
          const r = el.getBoundingClientRect();
          const mid = r.top + r.height * 0.5;
          const progress = (mid - vh * 0.5) / vh;
          const strength = Number(el.dataset.parallax) || 18;
          el.style.setProperty("--sg-parallax", `${(progress * strength).toFixed(2)}px`);
        }

        // Hero — opening → some → logo grande → dock → copy
        if (heroTrack) {
          const r = heroTrack.getBoundingClientRect();
          const total = Math.max(1, r.height - vh);
          const p = clamp01(-r.top / total);
          heroTrack.style.setProperty("--hero-p", p.toFixed(4));

          if (heroPhoto) {
            const zoom = 1.08 - p * 0.05;
            const drift = (1 - p) * 14;
            heroPhoto.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`;
          }

          // Timeline: tagline → logo+SisGestão (hold longo) → nome some → mast → copy
          const openAt = narrow ? 0.02 : 0.025;
          const openOutAt = narrow ? 0.24 : 0.3;
          const brandAt = narrow ? 0.34 : 0.42;
          const wordOutAt = narrow ? 0.6 : 0.68;
          const mastAt = narrow ? 0.58 : 0.66;
          const copyAt = narrow ? 0.66 : 0.76;
          const flyAt = narrow ? 0.8 : 0.86;
          const progressAt = narrow ? 0.84 : 0.9;
          const openInSpan = narrow ? 0.12 : 0.14;
          const openOutSpan = narrow ? 0.14 : 0.16;
          const brandInSpan = narrow ? 0.14 : 0.16;
          const wordOutSpan = narrow ? 0.16 : 0.18;

          // 1) "Tecnologia personalizada…" só após scroll — não no load
          const openIn = ease(clamp01((p - openAt) / openInSpan));
          const openOut = 1 - ease(clamp01((p - openOutAt) / openOutSpan));
          const openPresence = openIn * openOut;
          if (heroOpening) {
            const openY = (1 - openIn) * 26 + (1 - openOut) * -40;
            heroOpening.style.opacity = openPresence.toFixed(3);
            heroOpening.style.visibility = openPresence < 0.03 ? "hidden" : "visible";
            heroOpening.style.transform = `translate(-50%, calc(-50% + ${openY.toFixed(1)}px)) scale(${(0.97 + openIn * 0.03 - (1 - openOut) * 0.06).toFixed(3)})`;
            heroOpening.style.filter =
              openOut < 0.92 && openPresence > 0.05
                ? `blur(${((1 - openOut) * 8).toFixed(2)}px)`
                : "";
            heroOpening.setAttribute(
              "aria-hidden",
              openPresence > 0.4 ? "false" : "true",
            );
          }

          if (heroScrollHint) {
            const hintOut = ease(clamp01(p / (narrow ? 0.08 : 0.1)));
            const hintOn = 1 - hintOut;
            heroScrollHint.style.opacity = hintOn.toFixed(3);
            heroScrollHint.style.visibility = hintOn < 0.08 ? "hidden" : "visible";
            heroScrollHint.classList.toggle("is-on", hintOn > 0.2);
          }

          // 2–5) Logo+nome centro → mast (acima do Integre) → copy → S ao header
          if (heroBrand && heroSticky) {
            if (
              heroBrandCenterY == null ||
              heroBrandHeaderY == null ||
              heroBrandHeaderScale == null ||
              p < 0.05
            ) {
              const prev = heroBrand.style.transform;
              heroBrand.style.transform = "none";
              const stickyRect = heroSticky.getBoundingClientRect();
              const brandRect = heroBrand.getBoundingClientRect();
              const markRect = headerMark?.getBoundingClientRect();
              heroBrand.style.transform = prev;
              const brandCy = brandRect.top + brandRect.height * 0.5;
              const stickyCy = stickyRect.top + stickyRect.height * 0.48;
              const headerCy = markRect
                ? markRect.top + markRect.height * 0.5
                : (parseFloat(
                    getComputedStyle(document.documentElement).getPropertyValue(
                      "--header-h",
                    ),
                  ) || 68) * 0.5;
              heroBrandCenterY = stickyCy - brandCy;
              heroBrandHeaderY = headerCy - brandCy;
              const brandW = Math.max(1, brandRect.width);
              const markW = markRect?.width || 32;
              heroBrandHeaderScale = markW / brandW;
            }

            const brandIn = ease(clamp01((p - brandAt) / brandInSpan));
            const wordOut = ease(clamp01((p - wordOutAt) / wordOutSpan));
            // Centro grande → mast (acima do Integre)
            const mastDock = ease(clamp01((p - mastAt) / (narrow ? 0.14 : 0.16)));
            // Depois da copy, S sobe ao header
            const headerFly = ease(clamp01((p - flyAt) / 0.14));
            const handoff = ease(clamp01((headerFly - 0.78) / 0.22));
            const brandPresence = brandIn;
            const bigScale = narrow ? 2.35 : window.innerWidth < 700 ? 2.55 : 4.15;
            const mastScale = 1;
            const headerScale = heroBrandHeaderScale ?? 0.72;
            const scaleAfterMast =
              mastScale + (headerScale - mastScale) * headerFly;
            const scale =
              bigScale + (scaleAfterMast - bigScale) * mastDock;
            // y: centro → 0 (mast) → header
            const yAfterMast =
              0 + (heroBrandHeaderY ?? 0) * headerFly;
            const y =
              (heroBrandCenterY ?? 0) * (1 - mastDock) +
              yAfterMast * mastDock;
            const flyOpacity = brandPresence * (1 - handoff);

            heroBrand.style.opacity = flyOpacity.toFixed(3);
            heroBrand.style.visibility =
              flyOpacity < 0.03 ? "hidden" : "visible";
            heroBrand.style.pointerEvents = "none";
            heroBrand.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            heroBrand.style.filter =
              brandIn > 0.05 && headerFly < 0.98
                ? `drop-shadow(0 ${(18 - mastDock * 8 - headerFly * 6).toFixed(0)}px ${(36 - mastDock * 12 - headerFly * 10).toFixed(0)}px rgba(0,0,0,${(0.45 - mastDock * 0.12 - headerFly * 0.1).toFixed(2)}))`
                : "";

            if (heroWordmark) {
              const wordPresence = brandPresence * (1 - wordOut);
              heroWordmark.style.opacity = wordPresence.toFixed(3);
              heroWordmark.style.visibility =
                wordPresence < 0.03 ? "hidden" : "visible";
              heroWordmark.style.transform = `translate(-50%, ${(wordOut * -10).toFixed(1)}px) scale(${(1 - wordOut * 0.1).toFixed(3)})`;
              heroWordmark.style.filter =
                wordOut > 0.05 && wordPresence > 0.05
                  ? `blur(${(wordOut * 6).toFixed(2)}px)`
                  : "";
            }

            if (headerMark) {
              const markOn = handoff > 0.35 && brandPresence > 0.4;
              headerMark.classList.toggle("is-on", markOn);
              headerMark.setAttribute("aria-hidden", markOn ? "false" : "true");
              headerMark.tabIndex = markOn ? 0 : -1;
            }

            if (heroEmblem) {
              heroEmblem.setAttribute(
                "aria-hidden",
                handoff > 0.6 || brandPresence < 0.2 ? "true" : "false",
              );
            }
          }

          // Copy entra com o S já no mast; travessão/meta só no fim da sequência
          const restGate = ease(clamp01((p - copyAt) / 0.08));
          heroFrags.forEach((frag, k) => {
            const start = copyAt + 0.02 + k * (narrow ? 0.03 : 0.04);
            const enter = ease(clamp01((p - start) / (narrow ? 0.12 : 0.14))) * restGate;
            const y = (1 - enter) * (20 + k * 5);
            frag.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            frag.style.opacity = enter.toFixed(3);
            frag.style.filter = "";
            frag.classList.toggle("is-in", enter > 0.45);
            if (frag.classList.contains("hero-story__actions")) {
              frag.style.pointerEvents = enter > 0.5 ? "auto" : "none";
            }
          });

          if (heroProgress) {
            // Travessão só no fechamento do hero (copy pronta / S a caminho do header)
            const progressOn = ease(clamp01((p - progressAt) / 0.1)) > 0.4;
            heroProgress.classList.toggle("is-on", progressOn);
          }
        }

        // Pitch — hold OaaS → textos saem um a um → logo → dock → split
        if (pitchTrack) {
          const r = pitchTrack.getBoundingClientRect();
          const total = Math.max(1, r.height - vh);
          const p = clamp01(-r.top / total);
          pitchTrack.style.setProperty("--pitch-p", p.toFixed(4));

          // Textos de baixo saem um a um (só depois do hold longo)
          const copyExitAt = narrow ? 0.18 : 0.22;
          // Mobile: sem morph OaaS → logo+SisGestão (só desktop)
          const brandSwap = narrow
            ? 0
            : ease(clamp01((p - 0.34) / 0.12));
          // Logo grande segura e encolhe com calma
          const brandDock = narrow
            ? 0
            : ease(clamp01((p - 0.48) / 0.1));
          // Centro → esquerda (no mobile o split ainda libera visual/capítulos)
          const split = ease(
            clamp01((p - (narrow ? 0.42 : 0.54)) / (narrow ? 0.12 : 0.14)),
          );
          const isLayoutSplit = split > 0.28;
          const brandMorph = clamp01(brandSwap * 0.35 + brandDock * 0.65);

          if (pitchStage) pitchStage.style.setProperty("--pitch-split", split.toFixed(4));
          if (pitchSection) {
            pitchSection.style.setProperty("--pitch-split", split.toFixed(4));
            pitchSection.style.setProperty("--brand-morph", brandMorph.toFixed(4));
            pitchSection.classList.toggle("is-split", isLayoutSplit);
          }
          if (pitchBrand) {
            pitchBrand.style.setProperty("--brand-morph", brandMorph.toFixed(4));
          }

          if (
            !narrow &&
            pitchOaas &&
            pitchMark &&
            pitchMarkBigScale == null &&
            p > 0.02
          ) {
            const prevMark = pitchMark.style.transform;
            const prevOp = pitchMark.style.opacity;
            pitchMark.style.transform = "none";
            pitchMark.style.opacity = "1";
            pitchMark.style.visibility = "visible";
            const oaasLine = pitchOaas.querySelector("[data-pitch-brand-line]");
            const oaasFs = oaasLine
              ? parseFloat(getComputedStyle(oaasLine).fontSize)
              : pitchOaas.getBoundingClientRect().height * 0.45;
            const markFs = parseFloat(getComputedStyle(pitchMark).fontSize) || 1;
            const oaasH = Math.max(1, pitchOaas.getBoundingClientRect().height);
            const markH = Math.max(1, pitchMark.getBoundingClientRect().height);
            pitchMark.style.transform = prevMark;
            pitchMark.style.opacity = prevOp;
            const byHeight = oaasH / markH;
            const byType = (oaasFs * 1.9) / markFs;
            pitchMarkBigScale = Math.min(3.45, Math.max(2.45, Math.max(byHeight, byType)));
          }

          if (pitchOaas) {
            if (narrow) {
              // Mantém OaaS; some só quando os capítulos entram
              const oaasHold = 1 - ease(clamp01((split - 0.2) / 0.45));
              pitchOaas.style.opacity = oaasHold.toFixed(3);
              pitchOaas.style.visibility = oaasHold < 0.03 ? "hidden" : "visible";
              pitchOaas.style.transform = `translate3d(0, ${(
                (1 - oaasHold) * -10
              ).toFixed(1)}px, 0)`;
              pitchOaas.style.filter = "";
              pitchOaas.setAttribute(
                "aria-hidden",
                oaasHold > 0.4 ? "false" : "true",
              );
            } else {
              const oaasOut = 1 - brandSwap;
              pitchOaas.style.opacity = oaasOut.toFixed(3);
              pitchOaas.style.visibility = oaasOut < 0.03 ? "hidden" : "visible";
              pitchOaas.style.transform = `translate3d(0, ${(-brandSwap * 8).toFixed(1)}px, 0) scale(${(1 - brandSwap * 0.04).toFixed(3)})`;
              pitchOaas.style.filter =
                brandSwap > 0.12 && brandSwap < 0.9
                  ? `blur(${(brandSwap * 2.2).toFixed(2)}px)`
                  : "";
              pitchOaas.setAttribute("aria-hidden", brandSwap > 0.55 ? "true" : "false");
            }
          }

          if (pitchMark) {
            if (narrow) {
              pitchMark.style.opacity = "0";
              pitchMark.style.visibility = "hidden";
              pitchMark.style.transform = "none";
              pitchMark.style.filter = "";
              pitchMark.setAttribute("aria-hidden", "true");
            } else {
              const big = pitchMarkBigScale || (window.innerWidth < 700 ? 2.55 : 3.05);
              const scale = big + (1 - big) * brandDock;
              const markY =
                (1 - brandSwap) * 8 + (1 - brandDock) * 4 - brandDock * split * 6;
              // Dentro do mast: centro → esquerda no mesmo ritmo do split
              const hostW = pitchBrand?.clientWidth || 0;
              const markW = pitchMark.offsetWidth;
              const centerPad = Math.max(0, (hostW - markW) / 2);
              const markX = centerPad * (1 - split);
              pitchMark.style.opacity = brandSwap.toFixed(3);
              pitchMark.style.visibility = brandSwap > 0.02 ? "visible" : "hidden";
              pitchMark.style.transform = `translate3d(${markX.toFixed(1)}px, ${markY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
              pitchMark.style.filter =
                brandSwap > 0.12 && brandSwap < 0.88
                  ? `blur(${((1 - brandSwap) * 1.6).toFixed(2)}px)`
                  : "";
              pitchMark.setAttribute("aria-hidden", brandSwap > 0.45 ? "false" : "true");
            }
          }

          pitchBrandLines.forEach((line, k) => {
            const enter = ease(clamp01((p - k * 0.02) / 0.14));
            if (brandSwap > 0.02) {
              line.style.opacity = "1";
              line.style.transform = "none";
              line.style.filter = "";
              return;
            }
            const y = (1 - enter) * (20 + k * 6);
            line.style.opacity = enter.toFixed(3);
            line.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            line.style.filter = "";
          });

          let introPresence = 0;
          pitchWords.forEach((word, k) => {
            const start = 0.05 + k * 0.035;
            const enter = ease(clamp01((p - start) / 0.14));
            const exit = ease(
              clamp01((p - (copyExitAt + k * 0.05)) / 0.09),
            );
            const shown = enter * (1 - exit);
            introPresence = Math.max(introPresence, shown);
            word.style.opacity = shown.toFixed(3);
            word.style.transform = `translate3d(0, ${((1 - enter) * 10 + exit * -14).toFixed(1)}px, 0)`;
            word.style.filter = "";
          });

          pitchLines.forEach((line) => {
            const enter = ease(clamp01((p - 0.1) / 0.14));
            const exit = ease(
              clamp01((p - (copyExitAt + pitchWords.length * 0.05 + 0.02)) / 0.09),
            );
            const shown = enter * (1 - exit);
            introPresence = Math.max(introPresence, shown);
            line.style.opacity = shown.toFixed(3);
            line.style.transform = `translate3d(0, ${((1 - enter) * 10 + exit * -14).toFixed(1)}px, 0)`;
            line.style.filter = "";
          });

          if (pitchIntro) {
            pitchIntro.style.opacity = "1";
            pitchIntro.style.transform = "none";
            pitchIntro.style.filter = "";
            pitchIntro.style.visibility = introPresence < 0.03 ? "hidden" : "visible";
            pitchIntro.style.pointerEvents = "none";
          }

          if (pitchVisual) {
            if (narrow) {
              /* Topo desde o 1º frame: sem nascer embaixo e “pular” no order */
              const show = split > 0.04;
              pitchVisual.style.display = show ? "" : "none";
              pitchVisual.style.opacity = split.toFixed(3);
              pitchVisual.style.visibility = show ? "visible" : "hidden";
              const y = (1 - split) * -22;
              pitchVisual.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(0.97 + split * 0.03).toFixed(3)})`;
              pitchVisual.style.filter = "";
            } else {
              pitchVisual.style.display = "";
              pitchVisual.style.opacity = split.toFixed(3);
              pitchVisual.style.visibility = split > 0.04 ? "visible" : "hidden";
              pitchVisual.style.transform = `translate3d(${((1 - split) * 28).toFixed(1)}px, 0, 0) scale(${(0.97 + split * 0.03).toFixed(3)})`;
              pitchVisual.style.filter = "";
            }
          }

          const chapterCount = Math.max(1, pitchChapters.length);
          /* 01 fica bem mais tempo; 02/03 dividem o resto */
          const chapterWeights = [2.1, 1, 1].slice(0, chapterCount);
          const weightSum = chapterWeights.reduce((a, b) => a + b, 0) || 1;
          const chapterProgress = clamp01((p - 0.58) / 0.42);
          let bestIdx = 0;
          let bestPresence = 0;
          let cursor = 0;

          pitchChapters.forEach((chapter, i) => {
            const share = (chapterWeights[i] || 1) / weightSum;
            const start = cursor;
            const end = cursor + share;
            cursor = end;
            const local =
              (chapterProgress - start) / Math.max(0.001, share);
            const fall = i === 0 ? 0.92 : 0.84;
            let presence = softPresence(local, 0.14, fall);
            if (i === 0) presence *= ease(clamp01((split - 0.35) / 0.4));
            if (presence > bestPresence) {
              bestPresence = presence;
              bestIdx = i;
            }
            chapter.classList.toggle("is-on", presence > 0.45);
            chapter.style.opacity = presence.toFixed(3);
            chapter.style.visibility = presence > 0.03 ? "visible" : "hidden";
            chapter.style.transform = `translate3d(0, ${((1 - presence) * 22).toFixed(1)}px, 0)`;
            chapter.style.filter = "";
          });

          const frameIdx = split > 0.35 ? bestIdx : 0;
          pitchFrames.forEach((frame, i) => {
            frame.classList.toggle("is-on", i === frameIdx);
          });
          if (pitchCaption) {
            pitchCaption.textContent = pitchCaptions[frameIdx] || pitchCaptions[0];
            pitchCaption.style.opacity = split.toFixed(3);
            pitchCaption.style.filter = "";
          }
        }

        // Produto — triad → cards → sobe e corta no topo → véu revela Método
        if (surfacesTrack && surfaceCards.length) {
          const r = surfacesTrack.getBoundingClientRect();
          const total = Math.max(1, r.height - vh);
          const p = clamp01(-r.top / total);
          surfacesTrack.style.setProperty("--surfaces-p", p.toFixed(4));

          const n = surfaceCards.length;
          const triadDone = 0.12;
          const contentAt = 0.14;
          const enterEnd = 0.22;
          /* Mais scroll nas abas; saída curta no fim */
          const cardEnd = 0.86;
          const exitStart = 0.88;
          const exitDone = 0.97;
          const cardP = clamp01((p - enterEnd) / Math.max(0.01, cardEnd - enterEnd));
          const exitRaw = clamp01(
            (p - exitStart) / Math.max(0.01, exitDone - exitStart),
          );
          const veilOut = ease(clamp01((p - 0.91) / 0.09));
          surfacesTrack.style.setProperty("--surfaces-exit", exitRaw.toFixed(4));
          surfacesTrack.style.setProperty("--surfaces-veil", veilOut.toFixed(4));
          if (techBand) {
            techBand.style.setProperty("--surfaces-veil", veilOut.toFixed(4));
          }

          /*
            Progresso com dwell: a maior parte do scroll fica no meio da aba;
            a troca só acontece nas bordas (crossfade).
          */
          let progress = 0;
          if (p >= enterEnd) {
            const raw = Math.min(n - 0.0001, cardP * n);
            const i0 = Math.floor(raw);
            const f = raw - i0;
            let held;
            if (f < 0.2) held = (f / 0.2) * 0.18;
            else if (f < 0.8) held = 0.18 + ((f - 0.2) / 0.6) * 0.64;
            else held = 0.82 + ((f - 0.8) / 0.2) * 0.18;
            progress = Math.min(n - 0.0001, i0 + held);
          }
          const idx = Math.min(n - 1, Math.floor(progress + 0.2));

          /* Viagem fixa: atravessa a borda de cima do sticky (overflow:hidden) */
          const exitTravel = (surfacesSticky?.clientHeight || vh) + 64;
          const stagger = 0.12;

          /* Intro: sobe nítido e some pelo clip do topo */
          surfaceExitNodes.forEach((el, i) => {
            if (el.dataset.surfaceExit === "3") return;
            const local = clamp01(
              (exitRaw - i * stagger) / Math.max(0.01, 1 - i * stagger),
            );
            const nodeLift = ease(local);
            const y = -nodeLift * exitTravel;
            const gone = nodeLift > 0.97;
            el.style.opacity = gone ? "0" : "1";
            el.style.transform =
              nodeLift > 0.001
                ? `translate3d(0, ${y.toFixed(1)}px, 0)`
                : "none";
            el.style.filter = "none";
            el.style.visibility = gone ? "hidden" : "";
            el.style.pointerEvents = nodeLift > 0.55 ? "none" : "";
          });

          const kicker = surfaceExitNodes.find((el) => el.dataset.surfaceExit === "0");
          if (kicker) {
            const rise = ease(clamp01(p / 0.07));
            const nodeLift = ease(clamp01(exitRaw));
            const gone = nodeLift > 0.97;
            kicker.style.opacity = gone ? "0" : rise.toFixed(3);
            kicker.style.transform = `translate3d(0, ${((1 - rise) * 14 - nodeLift * exitTravel).toFixed(1)}px, 0)`;
            kicker.style.filter = "none";
            kicker.style.visibility = gone ? "hidden" : "";
          }

          surfaceTabs.forEach((tab, i) => {
            const rise = ease(clamp01((p - (0.05 + i * 0.04)) / 0.09));
            tab.style.opacity = rise.toFixed(3);
            tab.style.transform = `translate3d(0, ${((1 - rise) * 14).toFixed(1)}px, 0)`;
            tab.style.filter = "none";
            tab.classList.toggle("is-on", i === idx);
          });
          surfaceTriadRules.forEach((rule, i) => {
            const rise = ease(clamp01((p - (0.07 + i * 0.04)) / 0.09));
            rule.style.opacity = rise.toFixed(3);
            rule.style.transform = `scaleX(${(0.35 + rise * 0.65).toFixed(3)})`;
            rule.style.transformOrigin = "center";
            rule.style.filter = "none";
          });

          const rail = surfaceExitNodes.find((el) => el.dataset.surfaceExit === "2");
          if (rail) {
            const rise = ease(clamp01((p - (triadDone - 0.02)) / 0.08));
            const local = clamp01(
              (exitRaw - 2 * stagger) / Math.max(0.01, 1 - 2 * stagger),
            );
            const nodeLift = ease(local);
            const gone = nodeLift > 0.97;
            rail.style.opacity = gone ? "0" : rise.toFixed(3);
            rail.style.transform = `translate3d(0, ${((1 - rise) * 10 - nodeLift * exitTravel).toFixed(1)}px, 0)`;
            rail.style.filter = "none";
            rail.style.visibility = gone ? "hidden" : "";
          }

          /* Stage sobe e corta no topo; cards não duplicam o translate */
          const stageLeave = clamp01(
            (exitRaw - 3 * stagger) / Math.max(0.01, 1 - 3 * stagger),
          );
          const stageLift = ease(stageLeave);
          const stageGone = stageLift > 0.97;
          const stage = surfaceExitNodes.find((el) => el.dataset.surfaceExit === "3");

          surfaceCards.forEach((card, i) => {
            const local = progress - i;
            /*
              Crossfade sobreposto: na virada das abas as duas coexistem
              (evita o “pisque” com as duas em opacity 0).
            */
            let presence = 0;
            if (local > -0.4 && local < 1.4) {
              if (local < 0.25) {
                presence = ease(clamp01((local + 0.4) / 0.65));
              } else if (local < 0.75) {
                presence = 1;
              } else {
                presence = 1 - ease(clamp01((local - 0.75) / 0.65));
              }
            }
            const isOn = i === idx;
            card.classList.toggle("is-on", isOn);
            card.style.opacity = presence.toFixed(3);
            card.style.transform =
              presence > 0.992
                ? "none"
                : `translate3d(0, ${((1 - presence) * 8).toFixed(1)}px, 0)`;
            card.style.filter = "none";
            card.style.visibility = presence > 0.03 ? "visible" : "hidden";
            card.style.pointerEvents =
              isOn && stageLift < 0.4 ? "auto" : "none";
            card.style.zIndex = isOn ? "2" : presence > 0.25 ? "1" : "0";

            const pieces = surfaceCardPieces[i] || [];
            pieces.forEach((piece, k) => {
              let pieceIn;
              if (i === 0 && progress < 0.55) {
                pieceIn = ease(
                  clamp01((p - (contentAt + k * 0.015)) / 0.14),
                );
              } else {
                pieceIn = ease(
                  clamp01((local + 0.15 - k * 0.035) / 0.35),
                );
              }
              const rise = presence * pieceIn;
              piece.style.opacity = rise.toFixed(3);
              piece.style.filter = "none";
              piece.style.transform =
                rise >= 0.995
                  ? "none"
                  : `translate3d(0, ${((1 - rise) * (6 + k)).toFixed(1)}px, 0)`;
            });
          });

          if (stage) {
            stage.style.opacity = stageGone ? "0" : "1";
            stage.style.transform =
              stageLift > 0.001
                ? `translate3d(0, ${(-stageLift * exitTravel).toFixed(1)}px, 0)`
                : "none";
            stage.style.filter = "none";
            stage.style.visibility = stageGone ? "hidden" : "";
            stage.style.pointerEvents = stageLift > 0.4 ? "none" : "";
          }
        }

        // Cases — cobre o Método na saída; título só depois da faixa dominar a tela
        if (casesTrack && casesRail && casesViewport) {
          const r = casesTrack.getBoundingClientRect();
          const n = Math.max(1, casesCards.length);
          /* Centro: fade-in → hold longo → dock no canto (mobile mais enxuto) */
          const titleInVh = narrow ? 0.22 : 0.32;
          const titleHoldVh = narrow ? 0.32 : 0.55;
          const titleDockAnimVh = narrow ? 0.22 : 0.28;
          const cardArriveVh = narrow ? 0.16 : 0.22;
          const perCardVh = narrow ? 0.72 : 0.85;
          const trackVh =
            0.15 +
            titleInVh +
            titleHoldVh +
            titleDockAnimVh +
            cardArriveVh +
            n * perCardVh;
          const trackHeight = `${trackVh * 100}svh`;
          if (casesTrackHeightSet !== trackHeight) {
            casesTrackHeightSet = trackHeight;
            casesTrack.style.height = trackHeight;
          }

          /* Quanto da viewport o Cases já cobriu (0 = embaixo, 1 = topo) */
          const coverAmt = clamp01((vh - r.top) / Math.max(1, vh));
          const stickyEl = casesTrack.querySelector(".cases-gallery__sticky");
          const stickyTop = stickyEl
            ? stickyEl.getBoundingClientRect().top
            : r.top;
          const bandBottom = techBand
            ? techBand.getBoundingClientRect().bottom
            : 0;

          /* Tela 100% Parceiros → título no centro → dock no canto */
          const fullScreen =
            bandBottom <= vh * 0.04 &&
            stickyTop <= 8 &&
            coverAmt >= 0.96;

          if (!fullScreen) {
            casesTitleUnlockY = null;
            casesCardsUnlockY = null;
            casesCoverLatched = false;
          }

          if (fullScreen && casesTitleUnlockY == null) {
            casesTitleUnlockY = window.scrollY;
          }

          const titleScroll =
            casesTitleUnlockY == null
              ? 0
              : Math.max(0, window.scrollY - casesTitleUnlockY);
          const titleIn = ease(
            clamp01(titleScroll / Math.max(1, vh * titleInVh)),
          );
          const titleDock = ease(
            clamp01(
              (titleScroll - vh * titleInVh - vh * titleHoldVh) /
                Math.max(1, vh * titleDockAnimVh),
            ),
          );

          if (titleIn > 0.2) casesCoverLatched = true;

          if (casesCardsUnlockY == null && titleDock > 0.85) {
            casesCardsUnlockY = window.scrollY;
          }

          const cardScroll =
            casesCardsUnlockY == null
              ? 0
              : Math.max(0, window.scrollY - casesCardsUnlockY);
          const arrive = ease(
            clamp01(cardScroll / Math.max(1, vh * cardArriveVh)),
          );
          const travel = clamp01(
            (cardScroll - vh * cardArriveVh * 0.7) /
              Math.max(1, n * vh * perCardVh),
          );

          if (casesSection) {
            casesSection.style.setProperty("--cases-p", travel.toFixed(4));
            casesSection.style.setProperty("--cases-title-in", titleIn.toFixed(4));
            casesSection.style.setProperty(
              "--cases-title-dock",
              titleDock.toFixed(4),
            );
          }

          const firstCard = casesCards[0];
          const lastCard = casesCards[n - 1];
          const parkX = Math.max(
            0,
            casesViewport.clientWidth * 0.5 - (firstCard?.offsetLeft || 0),
          );
          const endX = lastCard ? -lastCard.offsetLeft : 0;
          const fromRight =
            parkX + Math.min(casesViewport.clientWidth * 0.55, 420);
          const x =
            arrive < 1
              ? fromRight + arrive * (parkX - fromRight)
              : parkX + travel * (endX - parkX);
          casesRail.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;

          if (casesViewport) {
            casesViewport.style.opacity = arrive.toFixed(3);
            casesViewport.style.transform = "none";
            casesViewport.style.visibility = arrive < 0.02 ? "hidden" : "visible";
          }

          const focusIdx =
            travel <= 0.02
              ? 0
              : Math.min(n - 1, Math.floor(travel * n * 0.999));
          casesCards.forEach((card, i) => {
            card.classList.toggle("is-focus", i === focusIdx && arrive > 0.55);
            card.style.opacity = "1";
            card.style.transform = "none";
          });
          if (casesProgress) {
            casesProgress.style.width = `${(travel * 100).toFixed(1)}%`;
          }
          // Baixo: lógica original + rolando pra baixo; cima: rolando pra cima
          const inGallery = arrive > 0.7 && focusIdx >= 1;
          const showDown = inGallery && casesScrollDir === "down";
          const showUp = inGallery && casesScrollDir === "up";
          if (casesDown) {
            casesDown.classList.toggle("is-on", showDown);
            casesDown.setAttribute("aria-hidden", showDown ? "false" : "true");
            casesDown.tabIndex = showDown ? 0 : -1;
          }
          if (casesUp) {
            casesUp.classList.toggle("is-on", showUp);
            casesUp.setAttribute("aria-hidden", showUp ? "false" : "true");
            casesUp.tabIndex = showUp ? 0 : -1;
          }
        }

        // Closing — lead entra quando a última tela aparece
        if (contactSticky && contactFrags.length) {
          const r = contactSticky.getBoundingClientRect();
          const enter = ease(
            clamp01((vh * 0.78 - r.top) / Math.max(1, vh * 0.5)),
          );
          contactFrags.forEach((frag) => {
            frag.style.transform = `translate3d(0, ${((1 - enter) * 18).toFixed(1)}px, 0)`;
            frag.style.opacity = enter.toFixed(3);
            frag.style.filter = "";
          });
        }

        ticking = false;
      });
    };

    const onTabClick = (event) => {
      const tab = event.currentTarget;
      const i = Number(tab.dataset.surfaceTab);
      if (!Number.isFinite(i) || !surfacesTrack || !surfaceCards.length) return;
      const rect = surfacesTrack.getBoundingClientRect();
      const total = Math.max(1, surfacesTrack.offsetHeight - window.innerHeight);
      /* Mesmo enterEnd/cardEnd do scroll */
      const enterEnd = 0.22;
      const cardEnd = 0.86;
      const targetP =
        enterEnd +
        (cardEnd - enterEnd) * ((i + 0.4) / surfaceCards.length);
      const targetY = window.scrollY + rect.top + targetP * total;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    };
    surfaceTabs.forEach((tab) => tab.addEventListener("click", onTabClick));

    const onCasesDown = (event) => {
      event.preventDefault();
      const target = document.getElementById("contato");
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const onCasesUp = (event) => {
      event.preventDefault();
      const target = document.getElementById("metodo");
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    casesDown?.addEventListener("click", onCasesDown);
    casesUp?.addEventListener("click", onCasesUp);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const failsafe = window.setTimeout(() => {
      nodes.forEach((n) => reveal(n));
    }, 3200);

    return () => {
      window.clearTimeout(failsafe);
      window.removeEventListener("scroll", onScroll);
      if (narrowMq.removeEventListener) narrowMq.removeEventListener("change", onNarrowChange);
      else narrowMq.removeListener?.(onNarrowChange);
      surfaceTabs.forEach((tab) => tab.removeEventListener("click", onTabClick));
      casesDown?.removeEventListener("click", onCasesDown);
      casesUp?.removeEventListener("click", onCasesUp);
      io.disconnect();
      storyIo.disconnect();
      root.classList.remove("story-armed");
    };
  }, []);
}
