import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'view' | 'drag'>('default');
  const [cursorText, setCursorText] = useState('');
  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(pointer: fine)').matches;
    }
    return false;
  });

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if the device has a mouse/fine pointer (disable entirely on touch/mobile)
    const mediaQuery = window.matchMedia('(pointer: fine)');

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsFinePointer(e.matches);
    };

    mediaQuery.addEventListener('change', handleMediaChange);

    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const val = cursorTarget.getAttribute('data-cursor');
        if (val === 'view') {
          setCursorType('view');
          setCursorText('VIEW');
          return;
        } else if (val === 'explore') {
          setCursorType('view');
          setCursorText('OPEN');
          return;
        } else if (val === 'drag') {
          setCursorType('drag');
          setCursorText('DRAG');
          return;
        }
      }

      const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
      if (interactive) {
        setCursorType('hover');
        setCursorText('');
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isFinePointer || !isVisible) {
    return null;
  }

  return (
    <div className="custom-cursor-container pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Outer dynamic cursor ring / badge */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorType === 'view' ? 68 : cursorType === 'hover' ? 44 : 28,
          height: cursorType === 'view' ? 68 : cursorType === 'hover' ? 44 : 28,
          borderColor: cursorType === 'view' 
            ? 'rgba(6, 182, 212, 0.8)' 
            : cursorType === 'hover' 
            ? 'rgba(6, 182, 212, 0.5)' 
            : 'rgba(255, 255, 255, 0.25)',
          backgroundColor: cursorType === 'view'
            ? 'rgba(6, 182, 212, 0.12)'
            : cursorType === 'hover'
            ? 'rgba(255, 255, 255, 0.04)'
            : 'rgba(255, 255, 255, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {cursorType === 'view' && (
          <span className="font-mono text-[10px] font-bold tracking-widest text-cyan-300">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center pinpoint dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorType === 'hover' || cursorType === 'view' ? 0 : 1,
          opacity: cursorType === 'view' ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"
      />
    </div>
  );
};
