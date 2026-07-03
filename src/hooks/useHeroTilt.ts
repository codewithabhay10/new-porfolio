import { useEffect, useRef } from "react";

/**
 * Mouse-tracking 3D tilt with an idle sway, lerped for smoothness.
 * Ported from the design source; disabled entirely when `enabled` is false
 * (reduced motion), leaving the name static.
 */
export function useHeroTilt(enabled: boolean) {
  const heroRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const el = nameRef.current;
    if (!hero || !el) return;
    if (!enabled) {
      el.style.transform = "none";
      return;
    }

    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let t = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      mx = (e.clientX - rect.left) / rect.width - 0.5;
      my = (e.clientY - rect.top) / rect.height - 0.5;
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
    };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);

    const loop = () => {
      const idleY = Math.sin(t) * 7;
      const idleX = Math.cos(t * 0.8) * 3.5;
      const targetY = idleY + mx * 16;
      const targetX = idleX - my * 9;
      cx += (targetY - cx) * 0.07;
      cy += (targetX - cy) * 0.07;
      el.style.transform = `rotateX(${cy}deg) rotateY(${cx}deg)`;
      t += 0.018;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  return { heroRef, nameRef };
}
