"use client";

import { useEffect, useRef, useState } from "react";

export default function ShakeMotionWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [shaking, setShaking] = useState(false);
  const lastScrollY = useRef(0);
  const lastDirection = useRef<"up" | "down" | null>(null);
  const cooldownRef = useRef(false);

  const triggerShake = (duration = 650) => {
    setShaking(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setShaking(true);
        setTimeout(() => {
          setShaking(false);
        }, duration);
      });
    });
  };

  useEffect(() => {
    triggerShake(700);
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const isSmallPhone = window.innerWidth < 640;
      if (!isSmallPhone) return;

      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;

      if (Math.abs(diff) < 28) return;

      const direction: "up" | "down" = diff > 0 ? "down" : "up";
      lastScrollY.current = currentY;

      if (direction !== lastDirection.current && !cooldownRef.current) {
        lastDirection.current = direction;
        cooldownRef.current = true;
        triggerShake(550);

        setTimeout(() => {
          cooldownRef.current = false;
        }, 1200);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <div className={shaking ? "animate-site-shake" : ""}>{children}</div>;
}