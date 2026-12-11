import { motion } from 'framer-motion';
import { techPartners } from '../data/portfolioData';

export default function TechPartners() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.8 }}
      aria-label="Core Technologies"
      className="relative z-10 w-full max-w-4xl mx-auto mt-8 md:mt-14 mb-12 px-6"
    >
      <p className="text-center text-xs font-mono uppercase tracking-[0.25em] text-[#a0d2ab]/60 mb-6">
        // Core Stack &amp; Runtime Nodes
      </p>
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-60 hover:opacity-100 transition-opacity duration-300">
        {techPartners.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2.5 text-gray-300 hover:text-[#00ff41] transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#00ff41]/70" />
            <span className="font-heading font-semibold text-lg md:text-xl tracking-wide">
              {item.name}
            </span>
            <span className="text-[11px] font-mono text-[#a0d2ab]/70 border border-white/10 rounded px-1.5 py-0.5">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
