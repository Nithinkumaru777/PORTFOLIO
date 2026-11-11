import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { CommandPalette } from './components/CommandPalette';
import { ShaderPlayground } from './components/ShaderPlayground';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PerfHud } from './components/PerfHud';
import { TerminalOverlay } from './components/TerminalOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { BeyondLimit } from './components/BeyondLimit';
import { Showcase } from './components/Showcase';
import { TechConstellation } from './components/TechConstellation';
import { StudioGallery } from './components/StudioGallery';
import { GitHubHud } from './components/GitHubHud';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { soundFx } from './utils/audio';
import type { ProjectItem } from './data/projectsData';

// Lazy load Background Shader so initial DOM and typography paints instantly
const BackgroundShader = lazy(() =>
  import('./components/BackgroundShader').then((module) => ({
    default: module.BackgroundShader,
  }))
);

export function App() {
  const [isLaunching, setIsLaunching] = useState(false);
  const [hasBooted, setHasBooted] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null
  );

  // Initialize Lenis smooth scroll synchronized to Motion's frame loop
  useLenis();

  // Global Ctrl+K / ⌘K shortcut for the Interactive Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundFx.playClick();
        setIsCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Top-of-Viewport Scroll Progress Laser Bar */}
      <ScrollProgress />

      {/* Interactive Ctrl+K / ⌘K Command Palette */}
      <CommandPalette isOpen={isCmdOpen} onClose={() => setIsCmdOpen(false)} />

      {/* Interactive Repository Architecture & Live Sandbox Drawer */}
      <ProjectDrawer
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      {/* Floating Bottom-Right WebGL & Physics Lab Dock */}
      <ShaderPlayground />

      {/* Real-time CRT Performance Telemetry HUD */}
      <PerfHud />

      {/* Cyber CRT Scanlines & Matrix Mode Overlay */}
      <TerminalOverlay />

      {/* Cinematic Split-Shutter Startup Preloader */}
      {!hasBooted && (
        <Preloader
          onLaunchStart={() => setIsLaunching(true)}
          onComplete={() => {
            setIsLaunching(true);
            setHasBooted(true);
          }}
        />
      )}

      {/* 3D WebGL 9,000-Particle Starfield, Neural Constellation & Chrome Shards (z-0) */}
      <Suspense fallback={<div className="fixed inset-0 bg-ink z-0" />}>
        <BackgroundShader />
      </Suspense>

      {/* Transparent Foreground Content Layer (z-10) so WebGL Universe shines through */}
      <div className="relative z-10 min-h-screen bg-transparent text-white selection:bg-volt/30 selection:text-white p-2 sm:p-4 md:p-6 font-sans">
        {/* Outer Container matching Scrolltide Synapse Framing */}
        <div className="relative max-w-[1600px] mx-auto">
          {/* Zero-Lag Ambient Cursor Tracer */}
          <CustomCursor />

          {/* Floating Top Island Dock */}
          <Navbar onOpenCommandPalette={() => setIsCmdOpen(true)} />

          {/* Structured Multi-Stage Synapse Experience for Nithin Kumar U */}
          <main className="relative z-10 flex flex-col gap-2">
            {/* Stage 1: Ambient Violet Field & Live Session Card (Frames 01-03) */}
            <Hero
              booted={isLaunching}
              onOpenCommandPalette={() => setIsCmdOpen(true)}
            />

            {/* Stage 2: 3D Cylindrical CoverFlow Showcase with Orbs & Watermark (Frames 04 & 16) */}
            <SelectedWork
              onInspectProject={(proj) => setInspectedProject(proj)}
            />

            {/* Stage 3: Beyond Every Limit with Glowing Star & Stats Stack (Frame 06) */}
            <BeyondLimit />

            {/* Stage 4: Build Beyond Every Limit with Giant Interactive 3D Liquid Chrome Star (Frames 10-12) */}
            <Showcase />

            {/* Stage 5: Interactive Neural Engineering & Skill Constellation Matrix */}
            <TechConstellation
              onInspectProject={(proj) => setInspectedProject(proj)}
            />

            {/* Stage 6: Studio Archive Gallery with Filter Tabs, 3D Tilt & Inspector (Frame 14) */}
            <StudioGallery
              onInspectProject={(proj) => setInspectedProject(proj)}
            />

            {/* Stage 6: Interactive GitHub Live Activity Telemetry Matrix */}
            <GitHubHud />
          </main>

          {/* Stage 7: High-Contrast Synapse Architectural Finale */}
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
