"use client";

import { Plus } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const text = `You're racing to create exceptional work, but traditional design tools slow you down with unnecessary complexity and steep learning curves.`;

const Introdaction = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Animate gradient movement with scroll
  const backgroundPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ["0% 0%", "0% 100%"]
  );

  return (
    <section ref={ref} className="py-15">
      <div className="container flex justify-center items-center flex-col mx-auto">
        {/* Header badge */}
        <div className="flex items-center justify-center gap-2 border border-lime-400 text-lime-400 rounded-full uppercase text-sm px-2 py-1 mb-2">
          <Plus className="w-4 h-4" />
          <span>Introdaction layers</span>
        </div>

        {/* Main text */}
        <div className="flex-col justify-center items-center text-4xl font-medium md:text-6xl lg:text-7xl text-center space-y-4">
          <span className="block">Your creative process deserves better.</span>

          {/* Animated scroll color text */}
          <motion.span
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgb(192,132,252), rgb(244,114,182))", // purple-400 → pink-400
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              backgroundPosition,
              backgroundSize: "100% 200%",
            }}
            className="block"
          >
            {text}
          </motion.span>

          <span className="text-lime-400 block">
            That&apos;s why we built layers
          </span>
        </div>
      </div>
    </section>
  );
};

export default Introdaction;