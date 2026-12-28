import Image from "next/image";
import { mediaAssets } from "@/content/media";
import styles from "./MediaFrame.module.css";

type MediaFrameProps = {
  asset: keyof typeof mediaAssets;
  ratio?: "horizon" | "landscape" | "portrait" | "square" | "practical";
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function MediaFrame({ asset, ratio = "landscape", priority = false, sizes = "(max-width: 768px) 100vw, 60vw", className = "" }: MediaFrameProps) {
  const media = mediaAssets[asset];
  return (
    <figure className={`${styles.frame} ${styles[ratio]} ${className}`} data-media-id={media.id}>
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "low"}
        quality={priority ? 75 : 65}
      />
    </figure>
  );
}
