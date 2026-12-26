"use client";

import React from "react";
import { BidirectionalReveal } from "./MotionPrimitives";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: RevealProps) {
  return (
    <BidirectionalReveal className={className} delay={delayMs / 1000}>
      {children}
    </BidirectionalReveal>
  );
}
