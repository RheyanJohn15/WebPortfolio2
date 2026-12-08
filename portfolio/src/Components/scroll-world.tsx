"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

const ScrollScene = dynamic(() => import("@/Components/scroll-scene"), {
  ssr: false,
  loading: () => null,
});

const REDUCED_MOTION_PROGRESS = 0.4;

export default function ScrollWorld() {
  const reduceMotion = Boolean(useReducedMotion());
  const progressRef = useRef(reduceMotion ? REDUCED_MOTION_PROGRESS : 0);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!reduceMotion) {
      progressRef.current = value;
    }
  });

  useEffect(() => {
    progressRef.current = reduceMotion
      ? REDUCED_MOTION_PROGRESS
      : scrollYProgress.get();
  }, [reduceMotion, scrollYProgress]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#07080C]" />
      <div className="absolute inset-0 h-full w-full sm:left-[10%] md:left-[18%]">
        <ScrollScene progressRef={progressRef} reducedMotion={reduceMotion} />
      </div>
      {/* Stronger left wash so hero copy stays readable over bloom */}
      <div className="absolute inset-0 bg-gradient-to-r from-background from-[8%] via-background/70 via-[32%] to-transparent to-[62%]" />
      <div className="absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-background/40 to-transparent" />
      {/* Soft forge glow at the right horizon */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_78%_42%,hsl(26_62%_56%/0.14),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background/50 to-transparent" />
    </div>
  );
}
