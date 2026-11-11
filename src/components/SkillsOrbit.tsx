import React from 'react';
import { motion } from 'motion/react';
import { SKILL_TAGS } from '../data/projectsData';
import { Cpu, Terminal, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const SkillsOrbit: React.FC = () => {
  return (
    <section id="skills" className="relative max-w-7xl mx-auto px-4 sm:px-6 py-28 border-t border-white/5">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>Technical Arsenal</span>
        </div>
        <h2 className="font-sans text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
          CORE CAPABILITIES &{' '}
          <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300">
            technologies
          </span>
        </h2>
        <p className="mt-4 text-zinc-400 text-sm">
          A high-performance spectrum spanning real-time WebGL graphics, full-stack microservices, and autonomous system automation.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
        {SKILL_TAGS.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            onMouseEnter={() => soundFx.playHover()}
            data-cursor="STACK"
            className="group relative rounded-2xl border border-white/10 bg-[#0c0d14]/70 p-5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-[#141624] hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400/80">
                {skill.category}
              </span>
              <h4 className="mt-1 font-sans text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                {skill.name}
              </h4>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-2 text-[10px] font-mono text-zinc-500">
              <span>{skill.level}</span>
              <CheckCircle2 className="w-3 h-3 text-cyan-400/60 group-hover:text-cyan-300 transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Philosophy / Architectural Pillars */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl border border-white/10 bg-[#0c0d14]/60 p-8 backdrop-blur-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-5">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-sans text-xl font-bold text-white">Interactive WebGL & Shaders</h3>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Delivering GPU-accelerated canvas experiences, fluid particle dynamics, and GLSL visual fidelity that run at constant 60fps on desktop and mobile.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0c0d14]/60 p-8 backdrop-blur-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-5">
            <Terminal className="w-5 h-5" />
          </div>
          <h3 className="font-sans text-xl font-bold text-white">Autonomous Automation & MV3</h3>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Architecting Chrome DevTools protocol instrumentation, background daemons, and system-level bots that eliminate redundant manual operations.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0c0d14]/60 p-8 backdrop-blur-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-5">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-sans text-xl font-bold text-white">Full-Stack Resilience</h3>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Type-safe APIs with Python FastAPI and TypeScript, paired with modern responsive frontends (React 19, Astro, Tailwind v4) built for real users.
          </p>
        </div>
      </div>
    </section>
  );
};
