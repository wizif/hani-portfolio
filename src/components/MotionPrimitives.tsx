"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="h-[2.5px] w-full origin-left bg-gradient-to-r from-emerald-700 via-teal-500 to-emerald-400"
      aria-hidden="true"
    />
  );
}

interface BidirectionalRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function BidirectionalReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 18,
}: BidirectionalRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealState, setRevealState] = useState<{
    visible: boolean;
    hiddenY: number;
  }>({ visible: true, hiddenY: yOffset });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState((prev) =>
              prev.visible ? prev : { visible: true, hiddenY: prev.hiddenY }
            );
          } else {
            // Elements above viewport rest at -yOffset (glide down when scrolling up);
            // elements below viewport rest at +yOffset (glide up when scrolling down).
            const nextHiddenY =
              entry.boundingClientRect.top < 0 ? -yOffset : yOffset;
            setRevealState({ visible: false, hiddenY: nextHiddenY });
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [yOffset]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        revealState.visible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: revealState.hiddenY, scale: 0.985 }
      }
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 26,
        mass: 0.8,
        delay: revealState.visible ? delay : 0,
      }}
      className={`min-w-0 ${className}`}
    >
      {children}
    </motion.div>
  );
}
