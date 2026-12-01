import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { Gap } from "@/components/ui/gap";

/**
 * A real product screenshot from /public. If the file isn't there yet, it's a content gap:
 * no stand-in images, no mock-ups passed off as the product.
 */
export function Screenshot({ src, alt, caption, width = 1600, height = 1000 }: { src: string; alt: string; caption?: string; width?: number; height?: number }) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
  if (!exists) {
    return (
      <div className="my-10 flex aspect-[16/10] w-full items-center justify-center border border-dashed border-gap/40 bg-gap-soft/40 p-6 text-center">
        <Gap>
          Screenshot needed: {alt} → save as public{src}
        </Gap>
      </div>
    );
  }
  return (
    <figure className="my-10">
      <div className="overflow-hidden border border-line bg-surface">
        <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" sizes="(min-width: 1024px) 900px, 100vw" />
      </div>
      {caption && <figcaption className="mt-3 text-[0.875rem] text-ink-3">{caption}</figcaption>}
    </figure>
  );
}
