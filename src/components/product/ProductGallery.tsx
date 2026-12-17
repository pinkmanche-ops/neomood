"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { SoldOutStamp } from "@/components/product/SoldOutStamp";

export function ProductGallery({ images, alt, toneClass, photo = true, soldOut = false }: { images: string[]; alt: string; toneClass: string; photo?: boolean; soldOut?: boolean }) {
  const [index, setIndex] = useState(0);
  const [squish, setSquish] = useState(0);

  useEffect(() => setIndex(0), [images]);
  const go = (d: number) => setIndex((i) => (i + d + images.length) % images.length);

  return (
    <div className="space-y-3 lg:sticky lg:top-28">
      <div
        className={cn("relative aspect-square overflow-hidden rounded-[32px] border-2 border-midnight shadow-hard-lg", toneClass)}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${alt} images`}
        onMouseLeave={() => photo && squish % 2 && setSquish((s) => s + 1)}
      >
        {!photo && (
          <div
            aria-hidden
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(#151515 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }}
          />
        )}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.button
            type="button"
            key={images[index] + (photo ? "" : squish)}
            onClick={() => setSquish((s) => s + 1)}
            aria-label={photo ? "Zoom image" : "Squeeze it"}
            className={cn("absolute", photo ? "inset-0 origin-center cursor-zoom-in" : "inset-[6%] origin-bottom cursor-pointer")}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={photo ? { opacity: 1, scale: squish % 2 ? 1.6 : 1 } : squish ? { opacity: 1, scaleX: [1, 1.2, 0.95, 1.03, 1], scaleY: [1, 0.75, 1.06, 0.98, 1] } : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: squish && !photo ? 0.6 : 0.3 }}
          >
            <Image
              src={images[index]}
              alt={`${alt} — image ${index + 1} of ${images.length}`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn(photo ? "object-cover" : "object-contain", soldOut && "grayscale")}
            />
          </motion.button>
        </AnimatePresence>
        {soldOut && <SoldOutStamp size="lg" />}
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-midnight bg-white transition-transform hover:scale-110">
              <ChevronLeft className="size-5" strokeWidth={3} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-midnight bg-white transition-transform hover:scale-110">
              <ChevronRight className="size-5" strokeWidth={3} />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <ul className="flex gap-3" aria-label="Choose image">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block size-20 overflow-hidden rounded-2xl border-2 border-midnight bg-white transition-transform sm:size-24",
                  i === index ? "-translate-y-1 shadow-hard" : "opacity-70 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill sizes="96px" className={photo ? "object-cover" : "object-contain p-1.5"} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
