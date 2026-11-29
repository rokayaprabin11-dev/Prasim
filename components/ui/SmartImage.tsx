import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

// Renders an image from public/ if the file exists, otherwise a neutral
// placeholder box with the expected filename (CLAUDE.md section 5).
//
// Paths come from IMAGE_PROMPTS.md (".webp"). If only a ".png" with the same
// name exists, that file is used as a fallback.

const publicDir = path.join(process.cwd(), "public");

function resolveSrc(src: string): string | null {
  if (fs.existsSync(path.join(publicDir, src))) return src;
  const png = src.replace(/\.webp$/, ".png");
  if (png !== src && fs.existsSync(path.join(publicDir, png))) return png;
  return null;
}

type Props = {
  src: string;
  /** Empty string for decorative images. */
  alt: string;
  /** CSS aspect ratio of the box, e.g. "4 / 3". Omit when the parent sets the size. */
  aspect?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  /** "contain" for illustrations that must not be cropped. */
  fit?: "cover" | "contain";
  /** Focal point for cropping, as CSS object-position (e.g. "85% 50%"). */
  focus?: string;
};

export function SmartImage({
  src,
  alt,
  aspect,
  sizes,
  priority,
  className = "",
  imageClassName = "",
  fit = "cover",
  focus,
}: Props) {
  const resolved = resolveSrc(src);
  const boxStyle = aspect ? { aspectRatio: aspect } : undefined;

  if (!resolved) {
    return (
      <div
        style={boxStyle}
        className={`relative flex items-center justify-center overflow-hidden border-2 border-dashed border-neutral-300 bg-neutral-100 p-4 ${className}`}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        {/* TODO(Prabin): add this image (see IMAGE_PROMPTS.md) */}
        <span className="max-w-full break-all text-center font-mono text-xs text-neutral-700">
          public{src}
        </span>
      </div>
    );
  }

  return (
    <div style={boxStyle} className={`relative overflow-hidden ${className}`}>
      <Image
        src={resolved}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={resolved.endsWith(".svg")}
        style={focus ? { objectPosition: focus } : undefined}
        className={`${fit === "contain" ? "object-contain" : "object-cover"} ${imageClassName}`}
      />
    </div>
  );
}
