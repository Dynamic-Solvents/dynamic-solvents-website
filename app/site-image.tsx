import type { CSSProperties } from "react";
import { imageVariants } from "./image-variants";
import { imagePlaceholders } from "./image-placeholders";

export type PictureAsset = {
  path: string;
  width: number;
  height: number;
  alt: string;
};

/** Hero photos cover a tall box below 900px, so they render wider than the viewport there. */
export const HERO_SIZES = "(max-width: 900px) 1080px, 100vw";

/** A width-descriptor srcset: pre-generated smaller variants, then the original at full width. */
function srcSet(image: PictureAsset, ext: "avif" | "webp") {
  const widths = imageVariants[image.path] ?? [];
  return [...widths.map(w => `${image.path}-${w}w.${ext} ${w}w`), `${image.path}.${ext} ${image.width}w`].join(", ");
}

/**
 * Art-directed, directly served local images; AVIF first for each crop.
 * `sizes` describes the rendered CSS width so the browser picks the smallest
 * adequate variant; it defaults to the full viewport.
 */
export function Picture({ asset, mobile, hero = false, sizes = "100vw", mobileSizes = "100vw" }: {
  asset: PictureAsset; mobile?: PictureAsset; hero?: boolean; sizes?: string; mobileSizes?: string;
}) {
  // A tiny blurred preview painted behind the hero while the real file downloads, so the slot
  // is never a blank block. Phones get the preview of their own crop (see .td-picture[data-preview]).
  const preview = hero ? imagePlaceholders[asset.path] : undefined;
  const mobilePreview = hero && mobile ? imagePlaceholders[mobile.path] : undefined;
  const style = preview ? { "--preview": `url(${preview})`, ...(mobilePreview ? { "--preview-mobile": `url(${mobilePreview})` } : {}) } as CSSProperties : undefined;
  return <picture className="td-picture" style={style} data-preview={preview ? "" : undefined}>
    {mobile && <>
      <source media="(max-width: 600px)" srcSet={srcSet(mobile, "avif")} sizes={mobileSizes} width={mobile.width} height={mobile.height} type="image/avif" />
      <source media="(max-width: 600px)" srcSet={srcSet(mobile, "webp")} sizes={mobileSizes} width={mobile.width} height={mobile.height} type="image/webp" />
    </>}
    <source srcSet={srcSet(asset, "avif")} sizes={sizes} width={asset.width} height={asset.height} type="image/avif" />
    {/* Preserve the direct static asset URL on both Cloudflare and Sites. */}
    <img src={`${asset.path}.webp`} srcSet={srcSet(asset, "webp")} sizes={sizes} alt={asset.alt} width={asset.width} height={asset.height} decoding="async"
      loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : undefined} />
  </picture>;
}
