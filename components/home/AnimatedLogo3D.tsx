"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedLogo3D() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="relative mx-auto mt-16 h-[340px] max-w-4xl overflow-visible sm:h-[440px] lg:h-[520px]"
      aria-label="Animated 3D LUMORA logo"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[90px]" />
        <div className="absolute left-[58%] top-[55%] h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/20 blur-[70px]" />
      </div>

      <div className="absolute left-1/2 top-1/2 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          drag
          dragConstraints={{ bottom: 90, left: -150, right: 150, top: -90 }}
          dragElastic={0.14}
          dragMomentum={false}
          whileDrag={{ cursor: "grabbing", scale: 1.035, rotateZ: 0 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: [0, 4, -2, 0],
                  rotateY: [-7, 8, -4, -7],
                  rotateZ: [-1, 1.2, -0.6, -1],
                  y: [0, -18, 0],
                }
          }
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror",
          }}
          className="touch-none cursor-grab select-none"
          style={{
            perspective: 1400,
            transformStyle: "preserve-3d",
          }}
          title="Drag the LUMORA 3D logo"
        >
          <div className="relative aspect-square overflow-hidden rounded-[28px] border border-white/10 bg-slate-950 shadow-[0_42px_120px_rgba(2,6,23,0.45)] ring-1 ring-blue-400/20">
            <motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: [0.18, 0.42, 0.18],
                      x: ["-35%", "35%", "-35%"],
                    }
              }
              transition={{
                duration: 5.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="absolute inset-y-0 left-1/2 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-md"
            />

            <Image
              src="/lumora-logo-3d-animated.png"
              alt="LUMORA 3D logo"
              width={1200}
              height={1200}
              priority
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
