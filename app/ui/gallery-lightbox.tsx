"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

type GalleryItem = {
  title: string;
  image: string;
  tall?: boolean;
  wide?: boolean;
};

export function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activeItem) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveItem(null);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem]);

  return (
    <>
      <div className="grid auto-rows-[220px] gap-4 sm:auto-rows-[230px] md:grid-cols-4">
        {items.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActiveItem(item)}
            className={`group relative overflow-hidden rounded-[1.75rem] text-left outline-none ring-sky-300/60 transition focus-visible:ring-2 ${
              item.tall ? "md:row-span-2" : ""
            } ${item.wide ? "md:col-span-2" : ""}`}
            aria-label={`Open ${item.title} photo`}
          >
            <img
              src={item.image}
              alt={`${item.title} at MADHAB LODGE`}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent transition group-hover:from-slate-950/75" />
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                View
              </div>
            </div>
            <p className="gallery-title absolute bottom-5 left-5 text-xl font-semibold text-white">
              {item.title}
            </p>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeItem ? (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/82 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              className="relative w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-950 shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-slate-950/55 text-white backdrop-blur transition hover:bg-white/15"
                aria-label="Close gallery image"
              >
                <X size={20} />
              </button>
              <img
                src={activeItem.image}
                alt={`${activeItem.title} at MADHAB LODGE`}
                className="max-h-[82vh] w-full object-contain"
                decoding="async"
              />
              <div className="border-t border-white/10 bg-slate-950/92 px-5 py-4">
                <p className="text-lg font-semibold text-white">{activeItem.title}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
