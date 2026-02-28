'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-strong p-8 md:p-12 max-w-lg w-full text-center relative z-10"
      >
        {/* Logo / Brand */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">YNSTA</h1>
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Artist Management</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/60 mb-8 text-base leading-relaxed"
        >
          Welcome. This intake form helps us understand you as an artist — your music, your brand, your goals. 
          Fill it out completely so we can evaluate how best to support your career.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            href="/form"
            className="inline-block w-full py-4 px-8 bg-gradient-brand rounded-xl text-white font-semibold text-lg 
                       hover:opacity-90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                       shadow-lg shadow-purple-500/25"
          >
            Start Your Intake Form
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-white/30 text-xs"
        >
          Takes about 10-15 minutes · Your progress saves automatically
        </motion.p>
      </motion.div>
    </main>
  );
}
