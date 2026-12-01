"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // milliseconds
  direction?: "up" | "down" | "left" | "right" | "fade" | "scale";
  threshold?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  threshold = 0,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = elementRef.current;
    if (!current) {
      setIsVisible(true);
      return;
    }

    const checkAndReveal = () => {
      if (!elementRef.current) return false;
      const rect = elementRef.current.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 180 && rect.bottom >= -180) {
        setIsVisible(true);
        return true;
      }
      if (rect.top < 0) {
        // Already scrolled past
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkAndReveal()) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 180) {
            setIsVisible(true);
            observer?.disconnect();
          }
        },
        {
          threshold,
          rootMargin: "180px 0px 180px 0px",
        }
      );
      observer.observe(current);
    }

    const onScroll = () => {
      if (checkAndReveal()) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        observer?.disconnect();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Failsafe: never stay invisible longer than 1.2s if user is near or browser skips observer
    const failsafe = window.setTimeout(() => {
      checkAndReveal();
    }, 350);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(failsafe);
    };
  }, [threshold]);

  const getTransformStyles = () => {
    if (isVisible) return "opacity-100 translate-x-0 translate-y-0 scale-100";

    switch (direction) {
      case "up":
        return "opacity-0 translate-y-6 sm:translate-y-8";
      case "down":
        return "opacity-0 -translate-y-6 sm:-translate-y-8";
      case "left":
        return "opacity-0 translate-x-6 sm:translate-x-8";
      case "right":
        return "opacity-0 -translate-x-6 sm:-translate-x-8";
      case "scale":
        return "opacity-0 scale-95";
      case "fade":
      default:
        return "opacity-0";
    }
  };

  return (
    <div
      ref={elementRef}
      style={{
        transitionDuration: "650ms",
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`transition-all will-change-transform ${getTransformStyles()} ${className}`}
    >
      {children}
    </div>
  );
}
