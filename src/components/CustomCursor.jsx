import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function CustomCursor() {
  const haloRef = useRef(null);
  const orbRef = useRef(null);
  const pulseLayerRef = useRef(null);
  const { theme } = usePortfolio();

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const halo = haloRef.current;
    const orb = orbRef.current;
    const pulseLayer = pulseLayerRef.current;
    if (!halo || !orb || !pulseLayer) return undefined;

    const palette =
      theme === 'dark'
        ? {
            borderIdle: 'rgba(96, 165, 250, 0.36)',
            borderActive: 'rgba(96, 165, 250, 0.72)',
            bgIdle: 'rgba(59, 130, 246, 0.03)',
            bgActive: 'rgba(59, 130, 246, 0.1)'
          }
        : {
            borderIdle: 'rgba(37, 99, 235, 0.32)',
            borderActive: 'rgba(37, 99, 235, 0.65)',
            bgIdle: 'rgba(37, 99, 235, 0.02)',
            bgActive: 'rgba(37, 99, 235, 0.08)'
          };

    halo.style.borderColor = palette.borderIdle;
    halo.style.backgroundColor = palette.bgIdle;

    let mouseX = -200;
    let mouseY = -200;
    let haloX = -200;
    let haloY = -200;
    let orbX = -200;
    let orbY = -200;

    let targetScale = 1;
    let currentScale = 1;
    let targetOrbScale = 1;
    let currentOrbScale = 1;
    let isPressed = false;
    let isVisible = false;
    let isInteractive = false;
    let animId;

    const applyInteractiveStyles = (active) => {
      halo.style.backgroundColor = active ? palette.bgActive : palette.bgIdle;
      halo.style.borderColor = active ? palette.borderActive : palette.borderIdle;
    };

    const onMouseMove = (e) => {
      let nextX = e.clientX;
      let nextY = e.clientY;
      let nextInteractive = false;

      try {
        const interactive = e.target?.closest?.(
          'button, a, [role="button"], .cursor-pointer'
        );

        if (interactive) {
          nextInteractive = true;
          const rect = interactive.getBoundingClientRect();
          if (rect.width < 260 && rect.height < 90) {
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            nextX = e.clientX + (cx - e.clientX) * 0.16;
            nextY = e.clientY + (cy - e.clientY) * 0.16;
          }
          targetScale = 1.44;
          targetOrbScale = 0.55;
        } else {
          const isTextInput = e.target?.closest?.('input, textarea, select');
          targetScale = isTextInput ? 0.65 : 1;
          targetOrbScale = isTextInput ? 0.7 : 1;
        }
      } catch {
        targetScale = 1;
        targetOrbScale = 1;
      }

      if (nextInteractive !== isInteractive) {
        isInteractive = nextInteractive;
        applyInteractiveStyles(isInteractive);
      }

      mouseX = nextX;
      mouseY = nextY;

      if (!isVisible) {
        isVisible = true;
        haloX = mouseX;
        haloY = mouseY;
        orbX = mouseX;
        orbY = mouseY;
        halo.style.opacity = '1';
        orb.style.opacity = '1';
      }
    };

    const onMouseDown = (e) => {
      isPressed = true;
      const pulse = document.createElement('span');
      pulse.className =
        'cursor-pulse-ring fixed top-0 left-0 rounded-full border border-blue-600/55 dark:border-blue-400/65 pointer-events-none will-change-transform';
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      pulseLayer.appendChild(pulse);
      window.setTimeout(() => pulse.remove(), 440);
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      halo.style.opacity = '0';
      orb.style.opacity = '0';
    };

    const onMouseEnter = () => {
      isVisible = true;
      halo.style.opacity = '1';
      orb.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const loop = () => {
      if (isVisible) {
        haloX += (mouseX - haloX) * 0.14;
        haloY += (mouseY - haloY) * 0.14;
        orbX += (mouseX - orbX) * 0.28;
        orbY += (mouseY - orbY) * 0.28;

        const finalTargetScale = isPressed ? targetScale * 0.78 : targetScale;
        currentScale += (finalTargetScale - currentScale) * 0.16;

        const finalOrbScale = isPressed ? targetOrbScale * 1.35 : targetOrbScale;
        currentOrbScale += (finalOrbScale - currentOrbScale) * 0.2;

        halo.style.transform = `translate3d(${haloX.toFixed(2)}px, ${haloY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
        orb.style.transform = `translate3d(${orbX.toFixed(2)}px, ${orbY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentOrbScale.toFixed(3)})`;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden no-print" aria-hidden="true">
      <div ref={pulseLayerRef} />

      <div
        ref={haloRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border transition-[background-color,border-color,opacity] duration-200 opacity-0 will-change-transform"
      />

      <div
        ref={orbRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-blue-600/80 dark:bg-blue-400/85 opacity-0 transition-opacity duration-200 will-change-transform"
      />
    </div>
  );
}
