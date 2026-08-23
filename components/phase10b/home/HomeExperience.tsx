"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HomeExperience.module.css";

const HomeWebGLEnhancement = dynamic(() => import("./HomeWebGLEnhancement"), {
  ssr: false,
});

type HomeAsset = {
  id: string;
  src: string;
  alt: string;
};

type HomeExperienceProps = {
  assets: {
    approach: HomeAsset;
    grove: HomeAsset;
    horizon: HomeAsset;
  };
  initialEngine: "a" | "b";
  forceRendererFailure: boolean;
};

const chapters = [
  "Property",
  "Approach",
  "Shore Line",
  "Threshold",
  "Place",
  "Coast",
  "Horizon",
] as const;

const directStates = [
  { label: "Approach", progress: 0.18 },
  { label: "Shore", progress: 0.5 },
  { label: "Horizon", progress: 1 },
] as const;

function clamp(value: number, minimum = 0, maximum = 1) {
  return Math.min(maximum, Math.max(minimum, value));
}

export function HomeExperience({ assets, initialEngine, forceRendererFailure }: HomeExperienceProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [engine, setEngine] = useState<"a" | "b">(initialEngine);
  const [rendererState, setRendererState] = useState<"idle" | "initializing" | "ready" | "failed">("idle");
  const [initializationMs, setInitializationMs] = useState<number | null>(null);

  const handleRendererState = useCallback((state: "initializing" | "ready" | "failed", duration?: number) => {
    setRendererState(state);
    if (typeof duration === "number") setInitializationMs(duration);
  }, []);

  const selectEngine = (nextEngine: "a" | "b") => {
    setEngine(nextEngine);
    setRendererState(nextEngine === "b" ? "initializing" : "idle");
    const url = new URL(window.location.href);
    url.searchParams.set("engine", nextEngine);
    window.history.replaceState(window.history.state, "", url);
  };

  const updateProgress = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || reducedMotion) return;
    const rect = wrapper.getBoundingClientRect();
    const headerOffset = window.innerWidth <= 900 ? 124 : 76;
    const distance = Math.max(wrapper.offsetHeight - window.innerHeight + headerOffset, 1);
    setProgress(clamp((headerOffset - rect.top) / distance));
  }, [reducedMotion]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [reducedMotion, updateProgress]);

  const goToProgress = (nextProgress: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper || reducedMotion) {
      setProgress(nextProgress);
      return;
    }
    const headerOffset = window.innerWidth <= 900 ? 124 : 76;
    const wrapperTop = window.scrollY + wrapper.getBoundingClientRect().top;
    const distance = Math.max(wrapper.offsetHeight - window.innerHeight + headerOffset, 1);
    setProgress(nextProgress);
    window.scrollTo({ top: wrapperTop - headerOffset + distance * nextProgress, behavior: "auto" });
  };

  const activeIndex = Math.min(chapters.length - 1, Math.floor(progress * chapters.length));
  const planOpacity = clamp(1 - progress * 1.35);
  const thresholdProgress = clamp((progress - 0.12) / 0.52);
  const coastProgress = clamp((progress - 0.42) / 0.48);
  const horizonProgress = clamp((progress - 0.6) / 0.4);
  const advancedWindow = clamp((progress - 0.08) / 0.84);
  const advancedVisibility = Math.sin(Math.PI * advancedWindow);
  const apertureInsetX = 37 - thresholdProgress * 37;
  const apertureInsetTop = 21 - thresholdProgress * 21;
  const apertureInsetBottom = 25 - thresholdProgress * 25;

  if (reducedMotion) {
    return (
      <section className={styles.experience} aria-labelledby="home-signature-title">
        <header className={styles.sectionHeader}>
          <p>Property → coast · reduced-motion interpretation</p>
          <h2 id="home-signature-title">A complete orientation, then a complete horizon.</h2>
        </header>
        <div className={styles.reducedPair}>
          <article className={styles.reducedPlan}>
            <p>01 · Orient</p>
            <h3>Arrival Grove → Grove Quarter → Social Heart → Shore Line</h3>
            <span>The guest path moves from inland shade toward the western coastal band.</span>
          </article>
          <figure className={styles.reducedHorizon} data-media-id={assets.horizon.id}>
            <Image src={assets.horizon.src} alt={assets.horizon.alt} fill sizes="(max-width: 700px) 100vw, 55vw" quality={75} priority />
            <figcaption>02 · Immerse · the property datum resolves as the horizon.</figcaption>
          </figure>
        </div>
        <p className={styles.reducedExplanation}>The full-motion version connects these composed states through a bounded spatial transition. No meaning or route choice depends on that travel.</p>
      </section>
    );
  }

  return (
    <section className={styles.experience} aria-labelledby="home-signature-title">
      <header className={styles.sectionHeader}>
        <div>
          <p>Signature experience · same-shell engine bakeoff</p>
          <h2 id="home-signature-title">The property becomes the view.</h2>
        </div>
        <p>Scroll normally, or use the three direct states. The east-to-west relationship line becomes architectural alignment, waterline, and finally horizon.</p>
      </header>

      <div className={styles.stageRun} ref={wrapperRef} data-home-engine={engine}>
        <article className={styles.stage} aria-label="Interactive property-to-coast transition">
          <div
            className={styles.planField}
            style={{
              opacity: planOpacity,
              transform: `perspective(1100px) rotateX(${progress * 9}deg) translate3d(0, ${progress * -7}%, ${progress * -90}px) scale(${1 - progress * 0.07})`,
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1200 760" preserveAspectRatio="none">
              <path className={styles.coastWash} d="M0 0h188c48 98-30 205 23 316s-28 227 11 444H0z" />
              <path className={styles.coastEdge} d="M188 0c48 98-30 205 23 316s-28 227 11 444" />
              <path className={styles.guestPath} d="M1070 650C912 593 865 486 746 418S485 329 236 236" />
              <path className={styles.topology} d="M1020 104C820 152 743 126 606 207S361 281 260 370M1120 291C885 308 827 276 695 336S444 412 286 521M1046 520C848 492 768 478 630 538S374 601 236 650" />
            </svg>
            <div className={styles.placeLabels}>
              <span className={styles.arrivalLabel}>Arrival Grove</span>
              <span className={styles.groveLabel}>Grove Quarter</span>
              <span className={styles.socialLabel}>Social Heart</span>
              <span className={styles.shoreLabel}>Shore Line</span>
            </div>
          </div>

          <figure
            className={`${styles.imagePlane} ${styles.approachPlane}`}
            data-media-id={assets.approach.id}
            style={{
              clipPath: `inset(${apertureInsetTop}% ${apertureInsetX}% ${apertureInsetBottom}% ${apertureInsetX}% round ${Math.max(0, 28 - thresholdProgress * 28)}px)`,
              opacity: clamp(0.68 + thresholdProgress * 0.32 - coastProgress),
              transform: `scale(${1.08 - thresholdProgress * 0.08}) translate3d(${(1 - thresholdProgress) * 8}%, 0, 0)`,
            }}
          >
            <Image src={assets.approach.src} alt="" fill sizes="100vw" quality={75} priority />
          </figure>

          <figure
            className={`${styles.imagePlane} ${styles.grovePlane}`}
            data-media-id={assets.grove.id}
            style={{
              clipPath: `polygon(0 0, ${44 - coastProgress * 12}% 0, ${56 - coastProgress * 10}% 100%, 0 100%)`,
              opacity: coastProgress * (1 - horizonProgress),
              transform: `translate3d(${(1 - coastProgress) * -12}%, 0, 0) scale(${1.08 - coastProgress * 0.04})`,
            }}
          >
            <Image src={assets.grove.src} alt="" fill sizes="52vw" quality={60} />
          </figure>

          <figure
            className={`${styles.imagePlane} ${styles.horizonPlane}`}
            data-media-id={assets.horizon.id}
            style={{
              clipPath: `inset(${(1 - coastProgress) * 28}% ${(1 - coastProgress) * 25}% ${(1 - coastProgress) * 25}% ${(1 - coastProgress) * 27}%)`,
              opacity: coastProgress,
              transform: `scale(${1.08 - horizonProgress * 0.08}) translate3d(${(1 - coastProgress) * 8}%, 0, 0)`,
            }}
          >
            <Image src={assets.horizon.src} alt={assets.horizon.alt} fill sizes="100vw" quality={75} priority />
          </figure>

          {engine === "b" ? (
            <div
              className={styles.advancedLayer}
              style={{ opacity: rendererState === "ready" ? advancedVisibility : 0 }}
              data-renderer-visible={rendererState === "ready" && advancedVisibility > 0.02 ? "true" : "false"}
            >
              <HomeWebGLEnhancement
                progress={progress}
                approachSrc={assets.approach.src}
                horizonSrc={assets.horizon.src}
                forceFailure={forceRendererFailure}
                onStateChange={handleRendererState}
              />
            </div>
          ) : null}

          <div
            className={styles.architectureFrame}
            style={{
              opacity: thresholdProgress * (1 - horizonProgress) * (engine === "b" && rendererState === "ready" ? 0.14 : 1),
              transform: `scaleX(${0.72 + thresholdProgress * 0.28}) translateY(${(1 - thresholdProgress) * 10}%)`,
            }}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>

          <div
            className={styles.datum}
            style={{
              width: `${32 + progress * 68}%`,
              top: `${68 - progress * 18}%`,
              transform: `rotate(${12 - progress * 12}deg)`,
            }}
            aria-hidden="true"
          />

          <div className={styles.stageTopline}>
            <p><span>{String(activeIndex + 1).padStart(2, "0")}</span> {chapters[activeIndex]}</p>
            <p>Inland <span aria-hidden="true">—</span> Western sea</p>
          </div>

          <div className={styles.engineControls} aria-label="Home transition rendering engine">
            <button type="button" aria-pressed={engine === "a"} onClick={() => selectEngine("a")}>
              Engine A <small>DOM / SVG / CSS</small>
            </button>
            <button type="button" aria-pressed={engine === "b"} onClick={() => selectEngine("b")}>
              Engine B <small>WebGL depth</small>
            </button>
            <p role="status" aria-live="polite">
              {engine === "a"
                ? "Engine A active."
                : rendererState === "ready"
                  ? `Engine B ready${initializationMs === null ? "" : ` in ${initializationMs.toFixed(0)} milliseconds`}.`
                  : rendererState === "failed"
                    ? "Engine B unavailable. Complete Engine A fallback active."
                    : "Engine B initializing. Complete Engine A remains visible."}
            </p>
          </div>

          <div className={styles.directControls} aria-label="Home transition states">
            {directStates.map((state) => (
              <button
                key={state.label}
                type="button"
                aria-pressed={Math.abs(progress - state.progress) < 0.12}
                onClick={() => goToProgress(state.progress)}
              >
                <span>{state.label}</span>
                <small>{Math.round(state.progress * 100)}%</small>
              </button>
            ))}
          </div>

          <div className={styles.stageCopy} style={{ color: progress > 0.38 ? "var(--p10-paper)" : "var(--p10-ink)" }}>
            <p className={styles.stageMode}>{progress < 0.52 ? "Orient" : "Immerse"}</p>
            <h3>{progress < 0.32 ? "A coast revealed by degrees." : progress < 0.69 ? "The route becomes a threshold." : "The coast, at a slower measure."}</h3>
          </div>

          <div className={styles.progressTrack} aria-hidden="true">
            <span style={{ width: `${progress * 100}%` }} />
          </div>
          <p className="visually-hidden" role="status" aria-live="polite">Home spatial transition: {chapters[activeIndex]}.</p>
        </article>
      </div>

      <noscript>
        <p>The interactive transition is optional. The complete nine-zone orientation and all onward routes remain available below.</p>
      </noscript>
    </section>
  );
}
