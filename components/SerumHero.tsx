"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function SerumHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) {
      return;
    }

    let frameId = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;

      const progress =
        distance > 0
          ? Math.min(Math.max(-rect.top / distance, 0), 1)
          : 0;

      const scale = 1 + progress * 0.1;
      const moveX = progress * -28;
      const moveY = progress * -14;
      const rotateY = progress * -2.5;

      image.style.transform = `
        perspective(1200px)
        translate3d(${moveX}px, ${moveY}px, 0)
        scale(${scale})
        rotateY(${rotateY}deg)
      `;

      content.style.transform = `translate3d(${-progress * 18}px, ${-progress * 8}px, 0)`;
      content.style.opacity = String(1 - progress * 0.45);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[170vh] bg-[#f4f0e9]"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#f4f0e9]">
        <div
          ref={imageRef}
          className="absolute inset-0 z-0 origin-center will-change-transform lg:left-auto lg:w-[54%]"
        >
          <Image
            src="/serum-background.jpg"
            alt="A skincare serum bottle with a glass dropper"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-cover object-center opacity-25 lg:object-contain lg:object-right lg:opacity-100"
          />
        </div>

        <div className="absolute inset-0 z-10 bg-[#f4f0e9]/65 lg:hidden" />

        <div className="absolute inset-y-0 left-[39%] z-10 hidden w-[18%] bg-gradient-to-r from-[#f4f0e9] to-transparent lg:block" />

        <div className="absolute -left-36 top-16 z-0 h-96 w-96 rounded-full bg-[#e6d3ae]/30 blur-3xl" />

        <div
          ref={contentRef}
          className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-6 pb-16 pt-28 will-change-transform lg:px-10"
        >
          <div className="w-full max-w-2xl lg:w-[48%]">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#9a6c2d] sm:text-sm">
              Every formula begins with a drop
            </p>

            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#25221f] sm:text-6xl xl:text-[4.6rem]">
              Know what every
              <span className="block font-serif italic text-[#af7d28]">
                drop
              </span>
              brings to your skin.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#625c55] sm:text-lg sm:leading-8">
              Explore skincare ingredients, organize your routine and receive
              clear explanations based on the products you use.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/login"
                className="rounded-full bg-[#292622] px-7 py-4 text-center font-semibold text-white shadow-[0_12px_30px_rgba(41,38,34,0.18)] transition duration-300 hover:-translate-y-1 hover:bg-black"
              >
                Build my routine
              </Link>

              <a
                href="#ingredients"
                className="rounded-full border border-[#bfae96] bg-white/30 px-7 py-4 text-center font-semibold text-[#514a42] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/70"
              >
                Explore ingredients
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 left-1/2 z-30 -translate-x-1/2 text-center">
          <p className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-[#71685e]">
            Scroll to continue
          </p>

          <div className="mx-auto mt-3 h-9 w-px animate-pulse bg-[#a97a36]" />
        </div>
      </div>
    </section>
  );
}
