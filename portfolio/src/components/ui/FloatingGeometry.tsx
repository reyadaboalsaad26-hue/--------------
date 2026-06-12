"use client";

import { motion } from "framer-motion";

export default function FloatingGeometry() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px]"
      >
        <div className="absolute inset-0 rounded-full border border-amber-500/10" />
        <div className="absolute inset-8 rounded-full border border-amber-500/5" />
        <div className="absolute inset-16 rounded-full border border-amber-500/3" />
      </motion.div>

      <motion.div
        animate={{
          y: [-20, 20, -20],
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-[15%] w-16 h-16 md:w-20 md:h-20"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent border border-amber-500/30 backdrop-blur-sm rounded-lg" />
      </motion.div>

      <motion.svg
        animate={{
          y: [20, -20, 20],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-32 left-[10%] w-12 h-12 md:w-16 md:h-16 text-amber-500/20"
        viewBox="0 0 100 100"
      >
        <polygon
          points="50,10 90,90 10,90"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </motion.svg>

      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-10, 10, -10],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          className="absolute w-2 h-2 rounded-full bg-amber-500/30"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 20}%`,
          }}
        />
      ))}
    </div>
  );
}
