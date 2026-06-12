"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import FloatingGeometry from "@/components/ui/FloatingGeometry";

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const rotateX = useTransform(y, [-300, 300], [8, -8]);
  const rotateY = useTransform(x, [-300, 300], [-8, 8]);

  const imageRotateX = useTransform(y, [-300, 300], [15, -15]);
  const imageRotateY = useTransform(x, [-300, 300], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 60, -60, 0],
            y: [0, -40, 40, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            x: [0, -60, 60, 0],
            y: [0, 40, -40, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[150px]"
        />
      </div>

      <FloatingGeometry />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* ===== Left: Text Content ===== */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/5 backdrop-blur-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-amber-400/80 text-sm font-medium tracking-wider uppercase">
                Available for Projects
              </span>
            </motion.div>

            <motion.div
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
              }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 font-display"
              >
                <span className="bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
                  Creative
                </span>
                <br />
                <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent">
                  Developer
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg md:text-xl text-white/50 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
              >
                Crafting digital experiences with precision and elegance.
                <br className="hidden md:block" />
                Specializing in modern web applications and immersive
                interfaces.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row items-center lg:justify-start gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#projects"
                  className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl font-semibold text-black overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]"
                >
                  <span className="relative z-10">View Projects</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#contact"
                  className="px-8 py-4 rounded-xl font-semibold text-white/80 border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-300"
                >
                  Contact Me
                </motion.a>
              </motion.div>

              {/* Social Icons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="flex items-center gap-3 mt-6 justify-center lg:justify-start"
              >
                <motion.a
                  href="https://github.com/reyadaboalsaad26-hue/reyadaboalsaad26_hue"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  className="group p-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/30 transition-all duration-300"
                >
                  <span className="block w-5 h-5 text-white/50 group-hover:text-white transition-all duration-300">
                    <GitHubIcon />
                  </span>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/reyad-abo-alsaad-271a14411"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  className="group p-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300"
                >
                  <span className="block w-5 h-5 text-white/50 group-hover:text-blue-400 transition-all duration-300">
                    <LinkedInIcon />
                  </span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>

          {/* ===== Right: Profile Image in 3D Glass Frame ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex-shrink-0"
          >
            <motion.div
              style={{
                rotateX: imageRotateX,
                rotateY: imageRotateY,
                transformPerspective: 1200,
              }}
              className="relative group"
            >
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-500/30 to-blue-600/20 blur-3xl group-hover:from-amber-500/40 group-hover:to-blue-600/30 transition-all duration-700 scale-110" />

              {/* Hexagon glass frame */}
              <div className="relative w-72 h-72 md:w-80 md:h-80">
                <svg
                  className="absolute inset-0 w-full h-full drop-shadow-[0_0_30px_rgba(245,158,11,0.15)]"
                  viewBox="0 0 320 320"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="hexGlow"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#f59e0b"
                        stopOpacity="0.4"
                      />
                      <stop
                        offset="50%"
                        stopColor="#f59e0b"
                        stopOpacity="0.1"
                      />
                      <stop
                        offset="100%"
                        stopColor="#3b82f6"
                        stopOpacity="0.2"
                      />
                    </linearGradient>
                    <clipPath id="hexClip">
                      <polygon points="160,10 290,85 290,235 160,310 30,235 30,85" />
                    </clipPath>
                    <filter id="glowFilter">
                      <feGaussianBlur
                        stdDeviation="6"
                        result="blur"
                      />
                      <feComposite
                        in="SourceGraphic"
                        in2="blur"
                        operator="over"
                      />
                    </filter>
                  </defs>

                  {/* Hexagon border */}
                  <polygon
                    points="160,10 290,85 290,235 160,310 30,235 30,85"
                    fill="rgba(255,255,255,0.04)"
                    stroke="url(#hexGlow)"
                    strokeWidth="2"
                    className="transition-all duration-500 group-hover:stroke-[3]"
                  />

                  {/* Inner decorative border */}
                  <polygon
                    points="160,25 275,92 275,228 160,295 45,228 45,92"
                    fill="none"
                    stroke="rgba(245,158,11,0.15)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Image inside hexagon */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[60px] m-[15px]">
                  <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-700">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/profile.jpg"
                      alt="Profile"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />

                    {/* Hover glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-500/0 via-transparent to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Corner ornaments */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const angle = i * 60 - 30;
                  const rad = (angle * Math.PI) / 180;
                  const cx = 160 + 130 * Math.cos(rad);
                  const cy = 160 + 130 * Math.sin(rad);
                  return (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="4"
                      fill="#f59e0b"
                      className="opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                    >
                      <animate
                        attributeName="r"
                        values="3;5;3"
                        dur={`${2 + i * 0.3}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  );
                })}
              </div>

              {/* Orbiting ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -top-4 -left-4 -right-4 -bottom-4 rounded-full border border-amber-500/10"
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="w-3 h-3 rounded-full bg-amber-500/40 absolute -top-1 left-1/2 -translate-x-1/2"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
        >
          <motion.div className="w-1 h-2 rounded-full bg-amber-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
