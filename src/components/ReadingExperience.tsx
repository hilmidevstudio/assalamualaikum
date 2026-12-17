"use client";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

type Chapter = { id: string; no: string; title: string };

export default function ReadingExperience({ chapters, children }: { chapters: Chapter[]; children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.hasAttribute("data-cover")) setActive(-1);
          else setActive(chapters.findIndex((c) => c.id === el.dataset.chapter));
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("[data-chapter],[data-cover]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = active >= 0 ? chapters[active] : null;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div aria-hidden="true" className="progress" style={{ scaleX }} />
      {current && (
        <nav className="chnav" aria-label="Daftar bagian">
          <button type="button" className="chnav-btn" aria-expanded={open} aria-controls="chnav-list" onClick={() => setOpen((v) => !v)}>
            <span aria-hidden="true">{current.no}</span>
            <span lang="en" className="chnav-title">{current.title}</span>
            <span className="sr-only">, bagian saat ini. Buka daftar bagian</span>
          </button>
          <ol id="chnav-list" className="chnav-list" hidden={!open}>
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-current={i === active ? "true" : undefined} onClick={() => setOpen(false)}>
                  <span aria-hidden="true">{c.no}</span> <span lang="en">{c.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {children}
    </MotionConfig>
  );
}
