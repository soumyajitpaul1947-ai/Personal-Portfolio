import { motion } from 'framer-motion';
import { Cpu, GraduationCap, Briefcase } from 'lucide-react';
import { profile, experiences } from '../data/portfolioData';

export default function AboutExperience() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 w-full max-w-6xl mx-auto px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#00ff41] mb-3">
          // 01. Identity &amp; Telemetry
        </p>
        <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
          Engineering at the intersection of <span className="text-[#00ff41]">AI</span> &amp;{' '}
          <span className="text-[#4dff79]">Design</span>.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bio & Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-5 glass-panel rounded-2xl p-7 md:p-8 border-[#00ff41]/25 flex flex-col justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41] font-mono text-xs mb-5">
              <Cpu size={14} />
              <span>OPERATOR_DOSSIER</span>
            </div>
            <p className="text-[#a0d2ab] font-mono text-sm md:text-base leading-relaxed">
              {profile.bio}
            </p>

            <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#00ff41] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white font-semibold text-base">
                    BCA in Machine Learning
                  </h3>
                  <p className="text-sm text-gray-400 font-mono">
                    EIILM-Kolkata • 2024 – 2028
                  </p>
                </div>
              </div>
              <p className="text-xs font-mono text-[#a0d2ab]/80 pl-8">
                Location: {profile.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-black/40 border border-white/10 p-3.5 hover:border-[#00ff41]/40 transition-colors"
              >
                <div className="text-2xl font-mono font-bold text-[#00ff41]">{stat.value}</div>
                <div className="text-xs text-gray-300 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              className="glass-panel rounded-2xl p-6 hover:border-[#00ff41]/40 hover:bg-white/[0.06] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00ff41] bg-[#00ff41]/10 px-2.5 py-1 rounded-md border border-[#00ff41]/20">
                    <Briefcase size={12} />
                    {exp.period}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                <p className="text-sm font-mono text-[#a0d2ab] mt-0.5 mb-4">{exp.organization}</p>
                <ul className="space-y-2 text-sm text-gray-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#00ff41] font-mono mt-0.5">&gt;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
