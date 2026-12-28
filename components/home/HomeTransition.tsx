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
    if (window.matchMedia("(max-width: 760px)").matches) {
      setProgress(1);
      return;
    }
    const rect = run.getBoundingClientRect();
    const distance = Math.max(run.offsetHeight - window.innerHeight + 76, 1);
    const next = clamp((76 - rect.top) / distance);
    setProgress(next);
    if (next > 0.2 && next < 0.96) setRendererRequested(true);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px)");
    if (motion.matches || mobile.matches) return;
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

  // Clean phased crossfade: SVG topographic diagram fades completely out BEFORE any photo fades in.
  const planOpacity = clamp(1 - progress / 0.18);
  const approachOpacity = clamp((progress - 0.16) / 0.1) * clamp(1 - (progress - 0.36) / 0.12);
  const groveOpacity = clamp((progress - 0.4) / 0.12) * clamp(1 - (progress - 0.64) / 0.14);
  const horizonOpacity = clamp((progress - 0.66) / 0.16);
  const copyTone = progress < 0.2 ? "light" : "dark";
  const rendererVisibility = progress > 0.22 && progress < 0.42
    ? Math.sin(Math.PI * clamp((progress - 0.22) / 0.2)) * 0.55
    : 0;

  const stageStyle = {
    "--home-progress": progress,
    "--home-plan-opacity": planOpacity,
    "--home-approach-opacity": approachOpacity,
    "--home-grove-opacity": groveOpacity,
    "--home-horizon-opacity": horizonOpacity,
  } as CSSProperties;

  return (
    <div
      ref={runRef}
      className={styles.run}
      data-enhanced={enhanced ? "true" : "false"}
      data-renderer-state={rendererState}
      data-copy-tone={copyTone}
      style={stageStyle}
    >
      <div className={styles.stage}>
        <div className={styles.planField} aria-hidden="true">
          <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice">
            <path className={styles.coastWash} d="M0 0h210c46 110-32 220 18 330s-24 218 14 430H0z" />
            <path className={styles.coastEdge} d="M210 0c46 110-32 220 18 330s-24 218 14 430" />
            <path className={styles.topology} d="M1040 84C830 132 745 108 604 192S356 266 248 352M1130 250C892 270 826 240 694 298S442 368 278 468M1060 448C858 422 768 412 628 466S382 522 252 572" />
            <path className={styles.guestPath} d="M1018 420C892 380 824 316 706 286S448 258 286 196" />
          </svg>
          <span className={styles.shoreLabel}>Shore Line</span>
          <span className={styles.socialLabel}>Social Heart</span>
          <span className={styles.groveLabel}>Grove Quarter</span>
          <span className={styles.arrivalLabel}>Arrival Grove</span>
        </div>

        <figure className={`${styles.plane} ${styles.approach}`} data-media-id={approach.id}>
          <Image src={approach.src} alt="" fill sizes="100vw" quality={65} />
        </figure>
        <figure className={`${styles.plane} ${styles.grove}`} data-media-id={grove.id}>
          <Image src={grove.src} alt="" fill sizes="100vw" quality={65} />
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

        <div className={styles.stageScrim} aria-hidden="true" />
        <div className={`${styles.stageCopy} ${styles.motionCopy}`}>
          <p>{progress < 0.42 ? "Shade" : progress < 0.72 ? "Interval" : "Horizon"}</p>
          <h3>{progress < 0.3 ? "A coast revealed by degrees." : progress < 0.66 ? "The route becomes a threshold." : "The coast, at a slower measure."}</h3>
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
