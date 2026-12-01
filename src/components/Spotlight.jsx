import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Spotlight() {
  const glowRef = useRef(null);
  const { theme } = usePortfolio();

  useEffect(() => {
    const el = glowRef.current;
    if (
      !el ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const color =
      theme === 'dark'
        ? 'rgba(59, 130, 246, 0.12)'
        : 'rgba(37, 99, 235, 0.08)';

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let isVisible = false;
    let rafId;

    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      if (isVisible) {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
          currentX += dx * 0.09;
          currentY += dy * 0.09;
          el.style.background = `radial-gradient(500px circle at ${currentX.toFixed(1)}px ${currentY.toFixed(1)}px, ${color}, transparent 58%)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed inset-0 z-[5] opacity-0 transition-opacity duration-500 no-print spotlight-follower"
      aria-hidden="true"
    />
  );
}
