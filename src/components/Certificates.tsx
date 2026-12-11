import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Lock, Unlock, Eye, X, Terminal } from 'lucide-react';
import { certificates } from '../data/portfolioData';

export default function Certificates() {
  const [unlocked, setUnlocked] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    "Hint: execute console.log('cert') or click Auto-Decrypt."
  );
  const [isError, setIsError] = useState(false);
  const [activeCert, setActiveCert] = useState<{ title: string; proofImage: string } | null>(null);

  const handleUnlockAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = codeInput.trim().replace(/\s+/g, '').toLowerCase();
    const accepted = [
      "console.log('cert')",
      'console.log("cert")',
      'console.log(cert)',
      'console.logcert',
      'cert',
    ];

    if (accepted.includes(normalized)) {
      setUnlocked(true);
      setIsError(false);
      setStatusMessage('Access granted. Certificate vault decrypted.');
    } else {
      setIsError(true);
      setStatusMessage("Syntax mismatch — try console.log('cert') or click Auto-Decrypt.");
    }
  };

  return (
    <section
      id="certificates"
      className="relative z-10 scroll-mt-24 w-full max-w-6xl mx-auto px-6 py-20 md:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mb-10"
      >
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#00ff41] mb-3">
          // 03. Verified Credentials
        </p>
        <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
          Encrypted certificate vault.
        </h2>
      </motion.div>

      {/* Terminal Unlock Gate */}
      {!unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-2xl p-6 md:p-8 border-[#00ff41]/30 mb-8 shadow-[0_0_40px_rgba(0,255,65,0.08)]"
        >
          <div className="flex items-center gap-3 mb-3 text-[#00ff41] font-mono text-sm">
            <Lock size={16} />
            <span>VAULT_STATUS: LOCKED // SECURITY CHALLENGE</span>
          </div>
          <p className="text-gray-300 text-sm md:text-base mb-5">
            Run <code className="text-[#00ff41] font-mono bg-black/50 px-2 py-0.5 rounded">console.log(&apos;cert&apos;)</code> in the terminal prompt below to decrypt all {certificates.length} verified certificates.
          </p>

          <form onSubmit={handleUnlockAttempt} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Terminal
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00ff41]"
              />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setIsError(false);
                }}
                placeholder="console.log('cert')"
                aria-label="Enter code to unlock certificates"
                className={`w-full pl-11 pr-4 py-3.5 rounded-full bg-black/60 border font-mono text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors ${
                  isError
                    ? 'border-red-500/70 focus:border-red-400'
                    : 'border-white/15 focus:border-[#00ff41]/60'
                }`}
              />
            </div>

            <button
              type="submit"
              className="glass-pill px-7 py-3.5 rounded-full font-mono text-sm text-[#00ff41] hover:text-[#4dff79] hover:bg-[#00ff41]/10 border-[#00ff41]/40 transition-all cursor-pointer shrink-0"
            >
              &gt; Execute Unlock
            </button>

            <button
              type="button"
              onClick={() => setUnlocked(true)}
              className="glass-pill px-6 py-3.5 rounded-full font-mono text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer shrink-0"
            >
              Auto-Decrypt
            </button>
          </form>

          <p
            className={`mt-3 text-xs font-mono ${
              isError ? 'text-red-400' : 'text-[#a0d2ab]'
            }`}
          >
            {statusMessage}
          </p>
        </motion.div>
      )}

      {unlocked && (
        <>
          <div className="flex items-center gap-2 text-xs font-mono text-[#00ff41] mb-6">
            <Unlock size={14} />
            <span>VAULT DECRYPTED // {certificates.length} CERTIFICATES ONLINE</span>
          </div>

          {/* Certificates Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {certificates.map((cert, idx) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-[#00ff41]/40 hover:bg-white/[0.06] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00ff41] bg-[#00ff41]/10 px-2.5 py-1 rounded border border-[#00ff41]/20">
                      <Award size={12} />
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-mono text-gray-400">{cert.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white leading-snug">{cert.title}</h3>
                  <p className="text-sm text-gray-300 mt-2.5 leading-relaxed">{cert.description}</p>
                </div>

                {cert.proofImage && (
                  <button
                    type="button"
                    onClick={() => setActiveCert({ title: cert.title, proofImage: cert.proofImage })}
                    className="mt-5 w-full glass-pill py-2.5 px-4 rounded-full font-mono text-xs text-[#00ff41] hover:text-[#4dff79] hover:bg-[#00ff41]/10 border-[#00ff41]/30 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>View Proof</span>
                  </button>
                )}
              </motion.article>
            ))}
          </motion.div>
        </>
      )}

      {/* Certificate Proof Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeCert.title}
              className="glass-panel border-[#00ff41]/40 bg-[#070b07]/95 rounded-2xl max-w-4xl w-full p-5 md:p-6 shadow-[0_0_50px_rgba(0,255,65,0.2)]"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                <h3 className="text-lg md:text-xl font-semibold text-white font-mono">
                  {activeCert.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-full glass-pill text-gray-300 hover:text-[#00ff41] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="rounded-xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center max-h-[75vh]">
                <img
                  src={activeCert.proofImage}
                  alt={`${activeCert.title} proof`}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
