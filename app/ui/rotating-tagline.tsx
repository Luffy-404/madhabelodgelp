"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const taglines = [
  "An address of peace",
  "Comfort beyond expectations",
  "Calm stays, warm memories",
  "Where comfort feels natural",
  "Peaceful stays in Boko",
  "Stay relaxed, stay refreshed",
];

export function RotatingTagline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % taglines.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="hero-tagline mt-5 flex min-h-12 items-center sm:min-h-14">
      <AnimatePresence mode="wait">
        <motion.p
          key={taglines[index]}
          className="font-handwriting relative text-3xl font-bold tracking-[0.02em] text-[#f8ddb0] sm:text-4xl"
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          {taglines[index]}
          <span className="tagline-cursor" aria-hidden="true" />
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
