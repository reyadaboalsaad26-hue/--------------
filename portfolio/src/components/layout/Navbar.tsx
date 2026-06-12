"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const navLinks = ["Home", "Projects", "About", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl px-6 py-3">
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="text-lg font-bold tracking-tight"
          >
            <span className="text-white">Redo</span>
            <span className="text-amber-500">code</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link}
                whileHover={{ scale: 1.05 }}
                href={`#${link.toLowerCase()}`}
                className="relative text-sm text-white/60 hover:text-white transition-colors"
              >
                {link}
                <motion.span
                  className="absolute -bottom-1 left-0 h-[2px] bg-amber-500"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                />
              </motion.a>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden md:block px-5 py-2 bg-amber-500 text-black rounded-lg text-sm font-semibold hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-shadow"
          >
            Let&apos;s Talk
          </motion.button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-6 h-5 flex flex-col justify-between"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-full bg-white rounded"
            />
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-[2px] w-full bg-white rounded"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-full bg-white rounded"
            />
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-2xl border border-white/10 bg-[#0a0a0f]/95 backdrop-blur-xl p-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
