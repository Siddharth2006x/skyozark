"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { assetPath } from "@/lib/asset-path";

interface SpatialBackdropProps {
  src: string;
  alt?: string;
}

export function SpatialBackdrop({ src, alt = "" }: SpatialBackdropProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.8 });

  const scrollScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -14;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [pointerX, pointerY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? { scale: 1.04 }
            : {
                x: smoothX,
                y: smoothY,
                scale: scrollScale,
                translateY: scrollY,
              }
        }
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src={assetPath(src)}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.68] contrast-[1.04]"
        />
      </motion.div>

      {/* Cinematic lighting & adaptive contrast scrims */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-obsidian/30 to-obsidian/78" />
      <div className="absolute -left-24 top-1/4 h-[32rem] w-[32rem] rounded-full bg-bronze/12 blur-[150px]" />
      <div className="absolute -right-24 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-ivory/8 blur-[140px]" />
    </div>
  );
}
