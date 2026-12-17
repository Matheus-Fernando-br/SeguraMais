"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

/** Revela o conteúdo com animação quando entra na tela. */
export function Reveal({
  children,
  delay = 0,
  as = "div",
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "article";
  className?: string;
  direction?: "up" | "left" | "right" | "zoom";
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const props = {
    ref,
    className: `reveal reveal-${direction} ${className}`,
    style: { transitionDelay: `${delay}ms` },
  };
  return as === "article" ? (
    <article {...props}>{children}</article>
  ) : (
    <div {...props}>{children}</div>
  );
}

/** Número que conta de 0 até `to` ao aparecer. */
export function Counter({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const render = (v: number) => `${prefix}${v}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      el.textContent = render(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = render(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, prefix, suffix]);

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
}

/** Estado de scroll: progresso (0-1) e se já rolou além de `threshold` px. */
export function useScroll(threshold = 40) {
  const [state, setState] = useState({ progress: 0, scrolled: false, y: 0 });
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setState({
          y,
          scrolled: y > threshold,
          progress: max > 0 ? Math.min(y / max, 1) : 0,
        });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [threshold]);
  return state;
}

/** Destaca no menu a seção visível. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}
