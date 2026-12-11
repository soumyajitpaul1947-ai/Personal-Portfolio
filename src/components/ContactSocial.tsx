import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Bot, Send, ExternalLink, Github, Linkedin, Instagram } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface ContactSocialProps {
  onOpenAI: () => void;
}

export default function ContactSocial({ onOpenAI }: ContactSocialProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ text: string; type: 'idle' | 'error' | 'success' }>({
    text: '',
    type: 'idle',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ text: 'Please complete all fields before transmitting.', type: 'error' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    setStatus({
      text: 'Opening your mail client with the encrypted payload ready...',
      type: 'success',
    });
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const socialNodes = [
    {
      name: 'LinkedIn',
      desc: 'Professional milestones, ML & engineering updates.',
      url: profile.linkedin,
      icon: Linkedin,
    },
    {
      name: 'GitHub',
      desc: 'Explore source repositories, Python tools, and web builds.',
      url: profile.github,
      icon: Github,
    },
    {
      name: 'Instagram',
      desc: 'Visual storytelling and photography via @soumyajit_clicks.',
      url: profile.instagram,
      icon: Instagram,
    },
  ];

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="relative z-10 scroll-mt-24 w-full max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#00ff41]">
              // 05. Uplink Channel
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
              Ready to collaborate or build together?
            </h2>
            <p className="text-[#a0d2ab] font-mono text-sm md:text-base leading-relaxed">
              Open for internships, freelance builds, ML prototypes, and product collaborations.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="glass-panel rounded-2xl p-5 flex items-center gap-4 hover:border-[#00ff41]/45 transition-all block"
            >
              <div className="p-3 rounded-xl bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41]">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-xs font-mono text-gray-400 uppercase">Direct Email</div>
                <div className="text-sm md:text-base font-mono text-white">{profile.email}</div>
              </div>
            </a>

            <button
              type="button"
              onClick={onOpenAI}
              className="w-full text-left glass-panel rounded-2xl p-5 flex items-center justify-between gap-4 border-[#00ff41]/30 hover:border-[#00ff41]/60 hover:bg-[#00ff41]/5 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41]">
                  <Bot size={20} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#00ff41] uppercase">AI Assistant</div>
                  <div className="text-sm md:text-base font-medium text-white">
                    Chat with Soumyajit&apos;s AI &rarr;
                  </div>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#00ff41] animate-pulse" />
            </button>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8 border-white/10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="block space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#a0d2ab]">
                  Name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder:text-gray-500 font-sans text-sm focus:outline-none focus:border-[#00ff41]/60 transition-colors"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#a0d2ab]">
                  Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder:text-gray-500 font-sans text-sm focus:outline-none focus:border-[#00ff41]/60 transition-colors"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a0d2ab]">
                Message
              </span>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                required
                className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder:text-gray-500 font-sans text-sm focus:outline-none focus:border-[#00ff41]/60 transition-colors resize-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="glass-pill px-8 py-3.5 rounded-full font-mono text-sm text-[#00ff41] hover:text-[#4dff79] hover:bg-[#00ff41]/10 border-[#00ff41]/40 shadow-[0_0_25px_rgba(0,255,65,0.18)] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={15} />
                <span>&gt; Transmit Message</span>
              </button>

              {status.type !== 'idle' && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-xs font-mono ${
                    status.type === 'error' ? 'text-red-400' : 'text-[#00ff41]'
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </section>

      {/* Social Portals Section */}
      <section id="social" className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {socialNodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.a
                key={node.name}
                href={node.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-6 hover:border-[#00ff41]/50 hover:bg-[#00ff41]/[0.05] transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-[#00ff41]/10 border border-[#00ff41]/25 text-[#00ff41] group-hover:scale-105 transition-transform">
                    <Icon size={20} />
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-gray-500 group-hover:text-[#00ff41] transition-colors"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#4dff79] transition-colors">
                    {node.name}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">{node.desc}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>
    </>
  );
}
