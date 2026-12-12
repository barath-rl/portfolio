import React, { useEffect, useState } from 'react';

const SCENES = [
  { id: 'scene-01', index: '01', title: 'INTRO', anchor: '#home' },
  { id: 'scene-02', index: '02', title: 'IDENTITY', anchor: '#identity' },
  { id: 'scene-03', index: '03', title: 'SYSTEMS', anchor: '#systems' },
  { id: 'scene-04', index: '04', title: 'WORK', anchor: '#work' },
  { id: 'scene-05', index: '05', title: 'EXPERIENCE', anchor: '#experience' },
  { id: 'scene-06', index: '06', title: 'TECHNOLOGY', anchor: '#tech' },
  { id: 'scene-07', index: '07', title: 'CONTACT', anchor: '#contact' },
];

export const SceneTracker: React.FC = () => {
  const [activeScene, setActiveScene] = useState<string>('scene-01');

  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveScene(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0,
    });

    SCENES.forEach((scene) => {
      const el = document.getElementById(scene.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeIndex = SCENES.findIndex((s) => s.id === activeScene);
  const currentScene = SCENES[activeIndex] || SCENES[0];

  const handleScrollTo = (anchor: string) => {
    const el = document.querySelector(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Vertical Scene Navigator (Right edge) */}
      <aside
        aria-label="Scene navigation"
        className="scene-tracker-container fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3 pointer-events-auto"
      >
        <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>{currentScene.index} / 07</span>
        </div>

        <nav className="flex flex-col items-end gap-2">
          {SCENES.map((scene) => {
            const isActive = scene.id === activeScene;
            return (
              <button
                key={scene.id}
                onClick={() => handleScrollTo(scene.anchor)}
                className="group flex items-center gap-3 text-right focus:outline-none cursor-pointer py-1"
                aria-label={`Scroll to Scene ${scene.index}: ${scene.title}`}
              >
                <span
                  className={`font-mono text-[10px] tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'text-cyan-300 opacity-100 font-semibold translate-x-0'
                      : 'text-slate-500 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
                  }`}
                >
                  {scene.title}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-6 h-1 bg-cyan-400 shadow-[0_0_10px_#06b6d4]'
                      : 'w-2 h-1 bg-white/20 group-hover:bg-white/50 group-hover:w-3'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Subtle Scene Chip (Bottom Left) */}
      <div className="scene-tracker-container fixed bottom-6 left-6 z-40 lg:hidden flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-[11px] font-mono text-slate-400 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-white font-medium">{currentScene.index} / 07</span>
        <span className="text-slate-600">//</span>
        <span className="text-cyan-300">{currentScene.title}</span>
      </div>
    </>
  );
};
