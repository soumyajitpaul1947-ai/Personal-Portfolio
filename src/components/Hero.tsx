import { motion } from 'framer-motion';
import { Sparkles, ArrowDownRight } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface HeroProps {
  onOpenAI: () => void;
}

export default function Hero({ onOpenAI }: HeroProps) {
  return (
    <section
      id="home"
      className="relative z-10 flex flex-col items-center justify-center pt-40 md:pt-52 pb-16 px-6 text-center w-full max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill border-[#00ff41]/30 mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-ping" />
        <span className="text-xs md:text-sm font-mono tracking-wider text-[#a0d2ab] uppercase">
          {profile.fullName} // ML &amp; Web Engineering
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        className="text-5xl md:text-7xl lg:text-[80px] font-semibold tracking-tight leading-[1.1] text-white hero-glow"
      >
        Awaken to the <br />
        Digital Craft
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
        className="mt-7 text-base md:text-2xl font-mono text-[#a0d2ab] leading-relaxed max-w-2xl"
      >
        Jack into the network. From machine learning pipelines to product-led web interfaces,
        engineering intelligent digital experiences.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#projects"
          className="glass-pill px-8 md:px-10 py-4 text-lg md:text-2xl rounded-full text-[#00ff41] hover:text-[#4dff79] font-mono tracking-wide hover:bg-[#00ff41]/10 transition-all border-[#00ff41]/40 shadow-[0_0_30px_rgba(0,255,65,0.2)] inline-flex items-center gap-3"
        >
          <span>&gt; Initialize System</span>
          <ArrowDownRight className="w-5 h-5 md:w-6 md:h-6" />
        </a>

        <button
          type="button"
          onClick={onOpenAI}
          className="glass-pill px-7 py-4 text-base md:text-lg rounded-full text-gray-200 hover:text-white font-mono tracking-wide hover:bg-white/10 transition-all cursor-pointer inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#00ff41]" />
          <span>Query AI Twin</span>
        </button>
      </motion.div>
    </section>
  );
}
