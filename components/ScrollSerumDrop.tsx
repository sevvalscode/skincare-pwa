"use client";

import { useEffect, useRef } from "react";

export default function ScrollSerumDrop() {
  const dropRef = useRef<HTMLDivElement>(null);
  const dropBodyRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const drop = dropRef.current;
    const dropBody = dropBodyRef.current;

    if (!drop || !dropBody) {
      return;
    }

    let animationFrame = 0;

    const updateDrop = () => {
      const maximumScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        maximumScroll > 0
          ? Math.min(Math.max(window.scrollY / maximumScroll, 0), 1)
          : 0;

      const availableHeight = Math.max(window.innerHeight - 260, 250);

      // The drop travels vertically through the visible screen.
      const y = 120 + progress * availableHeight;

      // This makes the drop gently move left and right.
      const maximumHorizontalMovement = Math.min(
        window.innerWidth * 0.24,
        220,
      );

      const x =
        Math.sin(progress * Math.PI * 5) *
        maximumHorizontalMovement;

      const rotation = Math.sin(progress * Math.PI * 6) * 25;
      const scale = 0.85 + Math.sin(progress * Math.PI) * 0.45;

      drop.style.transform = `
        translate3d(${x}px, ${y}px, 0)
        rotate(${rotation}deg)
        scale(${scale})
      `;

      // Change color according to the page position.
      if (progress < 0.25) {
        dropBody.style.fill = "#d98ba5";
      } else if (progress < 0.5) {
        dropBody.style.fill = "#78906c";
      } else if (progress < 0.75) {
        dropBody.style.fill = "#c68b52";
      } else {
        dropBody.style.fill = "#a44e69";
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateDrop);
    };

    updateDrop();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    >
      <div
        ref={dropRef}
        className="absolute left-1/2 top-0 -translate-x-1/2 will-change-transform"
      >
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d98ba5]/30 blur-2xl" />

        <svg
          width="64"
          height="86"
          viewBox="0 0 58 78"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_18px_20px_rgba(120,45,70,0.4)]"
        >
          <path
            ref={dropBodyRef}
            d="M29 3C23 15 7 33 7 51C7 63.7 16.8 74 29 74C41.2 74 51 63.7 51 51C51 33 35 15 29 3Z"
            fill="#d98ba5"
            className="transition-colors duration-500"
          />

          <ellipse
            cx="21"
            cy="42"
            rx="6"
            ry="12"
            transform="rotate(28 21 42)"
            fill="white"
            fillOpacity="0.42"
          />
        </svg>
      </div>
    </div>
  );
}