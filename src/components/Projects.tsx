import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, Rocket, X, Layers, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

const categories = ['All', ...new Set(projects.map((p) => p.category))];

type ProjectItem = (typeof projects)[number];

export default function Projects() {
  const [unlocked, setUnlocked] = useState(false);
  const [puzzleMsg, setPuzzleMsg] = useState('Select the command that means “to begin”.');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handlePuzzleChoice = (choice: string) => {
    if (choice === 'launch') {
      setUnlocked(true);
      setPuzzleMsg('System launched. Project matrix online.');
    } else {
      setPuzzleMsg('Access denied — select the command that means “to begin”.');
    }
  };

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="relative z-10 scroll-mt-24 w-full max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#00ff41] mb-3">
            // 04. Deployed Systems
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Interactive projects &amp; builds.
          </h2>
        </motion.div>

        {unlocked && (
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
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
        )}
      </div>

      {/* Launch Gate Puzzle */}
      {!unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-2xl p-6 md:p-8 border-[#00ff41]/30 mb-8"
        >
          <div className="flex items-center gap-2.5 text-[#00ff41] font-mono text-sm mb-3">
            <Rocket size={16} />
            <span>BOOT_GATE // INITIALIZE PROJECT GALLERY</span>
          </div>
          <p className="text-gray-300 text-sm md:text-base mb-5">{puzzleMsg}</p>
          <div className="flex flex-wrap gap-3">
            {['launch', 'pause', 'hide'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handlePuzzleChoice(option)}
                className="glass-pill px-7 py-3 rounded-full font-mono text-sm capitalize text-[#00ff41] hover:text-[#4dff79] hover:bg-[#00ff41]/10 border-[#00ff41]/35 transition-all cursor-pointer"
              >
                &gt; {option}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Projects Grid (only shown after launch gate is unlocked) */}
      {unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel rounded-2xl p-7 flex flex-col justify-between hover:border-[#00ff41]/45 hover:bg-white/[0.06] transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00ff41] bg-[#00ff41]/10 px-3 py-1 rounded-full border border-[#00ff41]/25">
                    <FolderGit2 size={13} />
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white group-hover:text-[#4dff79] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-300 mt-3 leading-relaxed">{project.summary}</p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-[#a0d2ab] bg-black/40 border border-white/10 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="mt-6 w-full glass-pill py-3 px-5 rounded-full font-mono text-xs md:text-sm text-[#00ff41] hover:text-[#4dff79] hover:bg-[#00ff41]/10 border-[#00ff41]/30 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Inspect Architecture</span>
                <ArrowUpRight size={15} />
              </button>
            </motion.article>
          ))}
        </motion.div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="glass-panel border-[#00ff41]/40 bg-[#070b07]/95 rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-[0_0_50px_rgba(0,255,65,0.2)]"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-[#00ff41] uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-semibold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-full glass-pill text-gray-300 hover:text-[#00ff41] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="text-gray-200 text-sm md:text-base leading-relaxed mt-5">
                {selectedProject.details}
              </p>

              <div className="mt-6 rounded-xl bg-black/50 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00ff41] mb-1.5">
                  <Layers size={14} />
                  <span>TECH STACK</span>
                </div>
                <p className="text-sm font-mono text-[#a0d2ab]">{selectedProject.stack}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-[#00ff41] bg-[#00ff41]/10 border border-[#00ff41]/25 px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
