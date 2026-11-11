import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/projectsData';
import { ProjectCard } from './ProjectCard';
import { soundFx } from '../utils/audio';
import { Sparkles } from 'lucide-react';

const CATEGORIES = ['All', 'AI & 3D', 'Systems & Tools', 'Full Stack', 'Automation'] as const;
type Category = typeof CATEGORIES[number];

export const ProjectGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCategoryChange = (cat: Category) => {
    soundFx.playClick();
    setActiveCategory(cat);
  };

  return (
    <section id="projects" className="relative max-w-7xl mx-auto px-4 sm:px-6 py-28">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated GitHub Works</span>
          </div>
          <h2 className="font-sans text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
            FLAGSHIP{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-300">
              repositories
            </span>
          </h2>
          <p className="mt-3 text-zinc-400 text-sm max-w-xl">
            Directly connected to GitHub. Every card features live metadata, tech stacks, and opens the exact source repository on click.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                onMouseEnter={() => soundFx.playHover()}
                data-cursor="FILTER"
                className={`relative rounded-full px-4 py-1.5 text-xs font-mono font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(56,189,248,0.5)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State Fallback */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-zinc-500 font-mono text-sm">
          No repositories found in this category.
        </div>
      )}
    </section>
  );
};
