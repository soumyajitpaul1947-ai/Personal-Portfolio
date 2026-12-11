import { useState } from 'react';
import MatrixRain from './components/MatrixRain';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechPartners from './components/TechPartners';
import AboutExperience from './components/AboutExperience';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import ContactSocial from './components/ContactSocial';
import AIChatbot from './components/AIChatbot';
import { profile } from './data/portfolioData';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden flex flex-col items-center">
      {/* Global Matrix Digital Rain & Atmospheric Effects */}
      <MatrixRain />
      <div className="fixed inset-0 bg-black/40 z-0 pointer-events-none" aria-hidden="true" />
      <div
        className="fixed top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-[#051505] to-transparent z-0 opacity-80 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="fixed w-[50%] h-[50%] bg-[#00ff41] opacity-[0.04] blur-[120px] rounded-full top-[-20%] left-[-10%] z-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="fixed w-[40%] h-[40%] bg-[#008f11] opacity-[0.04] blur-[100px] rounded-full top-[10%] right-[-10%] z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Glass Pill Navigation */}
      <Navbar onOpenAI={() => setChatOpen(true)} />

      {/* Main Content */}
      <main className="w-full flex flex-col items-center">
        <Hero onOpenAI={() => setChatOpen(true)} />
        <TechPartners />
        <AboutExperience />
        <Skills />
        <Certificates />
        <Projects />
        <ContactSocial onOpenAI={() => setChatOpen(true)} />
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-white/10 bg-black/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm font-mono text-gray-400">
          <p>
            <span className="text-[#00ff41]">{profile.brand}_</span> // {profile.fullName} &copy;{' '}
            {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-[#00ff41] transition-colors">
              Top
            </a>
            <a href="#projects" className="hover:text-[#00ff41] transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#00ff41] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Matrix AI Chatbot */}
      <AIChatbot
        isOpen={chatOpen}
        onToggle={() => setChatOpen((prev) => !prev)}
        onClose={() => setChatOpen(false)}
      />
    </div>
  );
}
