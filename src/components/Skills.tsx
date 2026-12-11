import { useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

const skillCategories = ['All', 'AI & Data', 'Web & UI', 'Tools & Core'];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative z-10 scroll-mt-24 w-full max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#00ff41] mb-3">
            // 02. Skill Matrix
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Core capabilities &amp; neural stack.
          </h2>
        </motion.div>

        <div className="flex flex-wrap gap-2">
          {skillCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-mono transition-all cursor-pointer ${
                  active
                    ? 'bg-[#00ff41]/15 text-[#00ff41] border border-[#00ff41]/50 shadow-[0_0_18px_rgba(0,255,65,0.2)]'
                    : 'glass-pill text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((skill, idx) => (
          <motion.article
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-[#00ff41]/40 hover:bg-white/[0.06] transition-all group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#a0d2ab] bg-white/5 px-2.5 py-1 rounded border border-white/10">
                  {skill.category}
                </span>
                <span className="text-xs font-mono text-[#00ff41]">{skill.percent}%</span>
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-[#4dff79] transition-colors">
                {skill.name}
              </h3>
              <p className="text-xs font-mono text-[#00ff41]/80 mt-1">{skill.level} proficiency</p>
              <p className="text-sm text-gray-300 mt-3 leading-relaxed">{skill.description}</p>
            </div>

            <div className="mt-6">
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percent}%` }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#008f11] via-[#00ff41] to-[#4dff79] shadow-[0_0_12px_rgba(0,255,65,0.6)]"
                />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
