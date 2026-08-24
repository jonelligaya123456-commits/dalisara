"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { MediaAsset } from "@/content/types";
import styles from "./HomeSignature.module.css";

const HomeWebGLEnhancement = dynamic(
  () => import("@/components/phase10b/home/HomeWebGLEnhancement"),
  { ssr: false },
);

type RendererState = "idle" | "initializing" | "ready" | "failed";

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function HomeTransition({ approach, grove, horizon }: { approach: MediaAsset; grove: MediaAsset; horizon: MediaAsset }) {
  const runRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const [rendererRequested, setRendererRequested] = useState(false);
  const [rendererState, setRendererState] = useState<RendererState>("idle");

  const update = useCallback(() => {
    const run = runRef.current;
    if (!run) return;
    const rect = run.getBoundingClientRect();
    const distance = Math.max(run.offsetHeight - window.innerHeight + 76, 1);
    const next = clamp((76 - rect.top) / distance);
    setProgress(next);
    if (next > 0.04 && next < 0.98) setRendererRequested(true);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const frame = window.requestAnimationFrame(() => {
      setEnhanced(true);
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const threshold = clamp((progress - 0.08) / 0.5);
  const coast = clamp((progress - 0.36) / 0.48);
  const horizonProgress = clamp((progress - 0.62) / 0.38);
  const rendererVisibility = Math.sin(Math.PI * clamp((progress - 0.08) / 0.84));
  const stageStyle = {
    "--home-progress": progress,
    "--home-threshold": threshold,
    "--home-coast": coast,
    "--home-horizon": horizonProgress,
  } as CSSProperties;

  return (
    <div
      ref={runRef}
      className={styles.run}
      data-enhanced={enhanced ? "true" : "false"}
      data-renderer-state={rendererState}
      style={stageStyle}
    >
      <div className={styles.stage}>
        <div className={styles.planField} aria-hidden="true">
          <svg viewBox="0 0 1200 760" preserveAspectRatio="none">
            <path className={styles.coastWash} d="M0 0h188c48 98-30 205 23 316s-28 227 11 444H0z" />
            <path className={styles.coastEdge} d="M188 0c48 98-30 205 23 316s-28 227 11 444" />
            <path className={styles.guestPath} d="M1070 650C912 593 865 486 746 418S485 329 236 236" />
            <path className={styles.topology} d="M1020 104C820 152 743 126 606 207S361 281 260 370M1120 291C885 308 827 276 695 336S444 412 286 521M1046 520C848 492 768 478 630 538S374 601 236 650" />
          </svg>
          <span className={styles.arrivalLabel}>Arrival Grove</span>
          <span className={styles.groveLabel}>Grove Quarter</span>
          <span className={styles.socialLabel}>Social Heart</span>
          <span className={styles.shoreLabel}>Shore Line</span>
        </div>

        <figure className={`${styles.plane} ${styles.approach}`} data-media-id={approach.id}>
          <Image src={approach.src} alt="" fill sizes="100vw" quality={60} />
        </figure>
        <figure className={`${styles.plane} ${styles.grove}`} data-media-id={grove.id}>
          <Image src={grove.src} alt="" fill sizes="(max-width: 760px) 100vw, 52vw" quality={60} />
        </figure>
        <figure className={`${styles.plane} ${styles.horizon}`} data-media-id={horizon.id}>
          <Image src={horizon.src} alt={horizon.alt} fill sizes="100vw" quality={75} />
        </figure>

        {rendererRequested ? (
          <div className={styles.renderer} style={{ opacity: rendererState === "ready" ? rendererVisibility : 0 }} aria-hidden="true">
            <HomeWebGLEnhancement
              progress={progress}
              approachSrc={approach.src}
              horizonSrc={horizon.src}
              forceFailure={false}
              onStateChange={(state) => setRendererState(state)}
            />
          </div>
        ) : null}

        <div className={styles.architecture} aria-hidden="true"><span /><span /><span /></div>
        <div className={styles.datum} aria-hidden="true" />
        <div className={`${styles.stageCopy} ${styles.motionCopy}`}>
          <p>{progress < 0.48 ? "Shade" : progress < 0.78 ? "Interval" : "Horizon"}</p>
          <h3>{progress < 0.34 ? "A coast revealed by degrees." : progress < 0.7 ? "The route becomes a threshold." : "The coast, at a slower measure."}</h3>
        </div>
        <div className={`${styles.stageCopy} ${styles.reducedCopy}`}>
          <p>Horizon</p>
          <h3>The coast, at a slower measure.</h3>
        </div>
        <div className={styles.progress} aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
