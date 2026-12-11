import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Trash2, Send, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

interface AIChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const SUGGESTIONS = [
  { label: 'About', query: 'Tell me about Soumyajit Paul' },
  { label: 'ML & Skills', query: 'What are your core programming and ML skills?' },
  { label: 'Projects', query: 'What projects have you built?' },
  { label: 'Collaborate', query: 'How can I collaborate or work with you?' },
  { label: 'Contact', query: 'What is your email and contact information?' },
];

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: "System online. I'm **Soumyajit's AI Assistant**.\n\nAsk me about skills, ML projects, education, or contact info.",
};

function renderFormattedLine(line: string) {
  // Parse **bold** and [label](url) safely as React nodes
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/[^\s)]+|mailto:[^\s)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="text-white font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        parts.push(
          <a
            key={match.index}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00ff41] underline hover:text-[#4dff79]"
          >
            {linkMatch[1]}
          </a>
        );
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

function FormattedBotText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('• ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-[#00ff41] font-mono">&gt;</span>
              <span>{renderFormattedLine(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={idx}>{renderFormattedLine(trimmed)}</p>;
      })}
    </div>
  );
}

export default function AIChatbot({ isOpen, onToggle, onClose }: AIChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? inputValue).trim();
    if (!text || isSending) return;

    if (!textOverride) setInputValue('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: historyPayload }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const reply =
        data.reply ||
        `Unable to process query right now. Email Soumyajit directly at ${profile.email}.`;

      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', text: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: `Local AI server is offline (start with \`node server.js\`).\n\nYou can still contact Soumyajit at [${profile.email}](mailto:${profile.email}).`,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Soumyajit AI Assistant"
            className="mb-4 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[520px] max-h-[75vh] rounded-2xl bg-[#070b07]/95 border border-[#00ff41]/35 backdrop-blur-xl shadow-[0_0_50px_rgba(0,255,65,0.2)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-black/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#00ff41]/15 border border-[#00ff41]/35 text-[#00ff41]">
                  <Terminal size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-mono font-bold text-white tracking-wide">
                    SOUMYAJIT_AI<span className="text-[#00ff41] animate-pulse">_</span>
                  </h3>
                  <p className="text-[11px] font-mono text-[#a0d2ab]">
                    Skills • Projects • Contact
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMessages([WELCOME_MSG])}
                  title="Clear conversation"
                  aria-label="Clear chat"
                  className="p-2 rounded-lg text-gray-400 hover:text-[#00ff41] hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  title="Close chat"
                  aria-label="Close chat window"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="px-4 py-2.5 border-b border-white/10 flex gap-2 overflow-x-auto bg-black/30">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => sendMessage(item.query)}
                  className="shrink-0 px-3 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-[#00ff41]/25 text-[#a0d2ab] hover:text-[#00ff41] hover:border-[#00ff41]/60 transition-colors cursor-pointer"
                >
                  &gt; {item.label}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      msg.sender === 'user'
                        ? 'bg-[#00ff41]/15 border border-[#00ff41]/40 text-white font-sans text-sm rounded-br-sm'
                        : 'bg-white/[0.06] border border-white/10 text-gray-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    ) : (
                      <FormattedBotText text={msg.text} />
                    )}
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex justify-start">
                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-white/10 bg-black/60 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Query skills, projects, contact..."
                disabled={isSending}
                className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-sm text-white placeholder:text-gray-500 font-mono focus:outline-none focus:border-[#00ff41]/60"
              />
              <button
                type="submit"
                disabled={isSending || !inputValue.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-full bg-[#00ff41]/20 border border-[#00ff41]/40 text-[#00ff41] hover:bg-[#00ff41]/30 disabled:opacity-40 transition-all cursor-pointer"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-label="Toggle AI Assistant"
        className="relative w-14 h-14 rounded-full glass-pill border-[#00ff41]/50 bg-[#050505]/90 text-[#00ff41] hover:text-[#4dff79] hover:bg-[#00ff41]/15 shadow-[0_0_30px_rgba(0,255,65,0.3)] flex items-center justify-center transition-all cursor-pointer"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00ff41] animate-ping opacity-75" />
        )}
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00ff41]" />
        )}
      </button>
    </div>
  );
}
