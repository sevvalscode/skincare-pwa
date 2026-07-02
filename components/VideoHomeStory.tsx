"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const VIDEO_START_TIME = 0.12;
const MIN_TIME_DELTA = 0.015;
const SHOW_TIMING_DEBUG = false;
const DESKTOP_STORY_HEIGHT = "360vh";
const MOBILE_STORY_HEIGHT = "300vh";
const DESKTOP_OBJECT_POSITION = "center center";
const MOBILE_OBJECT_POSITION = "58% center";

type ChapterId = "discover" | "ingredients" | "routine" | "analysis" | "begin";

type StoryScene = {
  id: ChapterId;
  eyebrow: string;
  headline: string;
  description: string;
};

const scenes: StoryScene[] = [
  {
    id: "discover",
    eyebrow: "Your routine, understood",
    headline: "Understand what every drop brings to your skin.",
    description:
      "Explore your products, ingredients and routine through clear, personalized explanations.",
  },
  {
    id: "ingredients",
    eyebrow: "Decode the formula",
    headline: "Know what is inside your products.",
    description:
      "Turn complicated ingredient lists into information that feels understandable.",
  },
  {
    id: "routine",
    eyebrow: "Build your ritual",
    headline: "Create a routine made for your skin.",
    description:
      "Organize morning and evening products and understand how they fit together.",
  },
  {
    id: "analysis",
    eyebrow: "Personalized insight",
    headline: "Understand what works together—and what may not.",
    description:
      "See possible ingredient overlap, routine cautions and missing information.",
  },
  {
    id: "begin",
    eyebrow: "Begin your skincare story",
    headline: "Make every drop meaningful.",
    description:
      "Create your profile, add your products and begin understanding the routine you use every day.",
  },
];

const STORY_CHAPTERS: Array<{
  id: ChapterId;
  label: string;
  startTime: number;
  endTime: number | null;
}> = [
  { id: "discover", label: "Discover", startTime: 0.12, endTime: 1.9 },
  { id: "ingredients", label: "Ingredients", startTime: 1.9, endTime: 3.8 },
  { id: "routine", label: "Routine", startTime: 3.8, endTime: 5.9 },
  { id: "analysis", label: "Analysis", startTime: 5.9, endTime: 8 },
  { id: "begin", label: "Begin", startTime: 8, endTime: null },
];

const CHAPTER_THEMES: Record<
  ChapterId,
  {
    overlay: string;
    accent: string;
    text: string;
    veil: string;
  }
> = {
  discover: {
    overlay: "rgba(255, 247, 237, 0.18)",
    accent: "#d6ad73",
    text: "#fffaf4",
    veil: "rgba(18, 14, 12, 0.74)",
  },
  ingredients: {
    overlay: "rgba(241, 215, 178, 0.2)",
    accent: "#e7c181",
    text: "#2d2521",
    veil: "rgba(22, 15, 12, 0.5)",
  },
  routine: {
    overlay: "rgba(38, 48, 36, 0.26)",
    accent: "#efe0c8",
    text: "#fff7ea",
    veil: "rgba(15, 20, 16, 0.58)",
  },
  analysis: {
    overlay: "rgba(47, 36, 29, 0.38)",
    accent: "#d89d57",
    text: "#fff8ec",
    veil: "rgba(10, 8, 8, 0.66)",
  },
  begin: {
    overlay: "rgba(255, 244, 228, 0.32)",
    accent: "#d1a15f",
    text: "#292326",
    veil: "rgba(22, 16, 13, 0.5)",
  },
};

const ingredientCards = [
  {
    name: "Niacinamide",
    detail: "Barrier support",
    status: "Support",
    className: "left-[55%] top-[18%]",
    lift: "12px",
    rotate: "-3deg",
    scale: "0.94",
  },
  {
    name: "Glycerin",
    detail: "Hydration",
    status: "Hydration",
    className: "left-[70%] top-[54%]",
    lift: "-10px",
    rotate: "2deg",
    scale: "1",
  },
  {
    name: "Fragrance",
    detail: "Possible sensitivity",
    status: "Caution",
    className: "left-[39%] top-[66%]",
    lift: "16px",
    rotate: "3deg",
    scale: "0.88",
  },
];

const routineSteps = ["Cleanser", "Serum", "Moisturizer", "Sunscreen"];

const findings = [
  {
    title: "Hydration support",
    status: "Positive",
    value: "88%",
    tone: "bg-[#c8d9bc] text-[#243022]",
  },
  {
    title: "Active overlap",
    status: "Caution",
    value: "54%",
    tone: "bg-[#efd0a3] text-[#3b2a18]",
  },
  {
    title: "Usage frequency",
    status: "Information needed",
    value: "32%",
    tone: "bg-[#ded8cd] text-[#2f2a25]",
  },
];

function clamp(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

function getChapterEndTime(
  chapter: (typeof STORY_CHAPTERS)[number],
  duration: number,
) {
  return chapter.endTime ?? duration;
}

function getChapterIndexForTime(time: number, duration: number) {
  const index = STORY_CHAPTERS.findIndex((chapter) => {
    const endTime = getChapterEndTime(chapter, duration);

    return time >= chapter.startTime && time < endTime;
  });

  return index === -1 ? STORY_CHAPTERS.length - 1 : index;
}

function getLocalChapterProgress(
  time: number,
  chapter: (typeof STORY_CHAPTERS)[number],
  duration: number,
) {
  const endTime = getChapterEndTime(chapter, duration);
  const distance = endTime - chapter.startTime;

  return distance > 0 ? clamp((time - chapter.startTime) / distance) : 0;
}

type VideoHomeStoryProps = {
  videoPath: string;
  videoExists: boolean;
};

export default function VideoHomeStory({
  videoPath,
  videoExists,
}: VideoHomeStoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const durationRef = useRef(VIDEO_START_TIME);
  const targetTimeRef = useRef(VIDEO_START_TIME);
  const hasMetadataRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const activeSceneRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const scrollPromptRef = useRef<HTMLParagraphElement | null>(null);
  const debugProgressRef = useRef<HTMLSpanElement | null>(null);
  const debugTargetTimeRef = useRef<HTMLSpanElement | null>(null);
  const debugCurrentTimeRef = useRef<HTMLSpanElement | null>(null);
  const debugChapterRef = useRef<HTMLSpanElement | null>(null);

  const [hasMounted, setHasMounted] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  useEffect(() => {
    const mountFrame = window.requestAnimationFrame(() => {
      setHasMounted(true);
    });

    return () => {
      window.cancelAnimationFrame(mountFrame);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreference = () => {
      reducedMotionRef.current = mediaQuery.matches;
      setIsReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (!hasMounted) {
      return;
    }

    const section = sectionRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;

    if (!section || !stage) {
      return;
    }

    const setProgress = (
      progress: number,
      targetTime: number,
      localProgress: number,
    ) => {
      const percent = Math.round(progress * 100);
      const videoScale = 1.03 + progress * 0.07;
      const videoX = (progress - 0.5) * -2.2;
      const videoY = progress * -1.2;

      stage.style.setProperty("--story-progress", String(progress));
      stage.style.setProperty("--scene-progress", String(localProgress));
      stage.style.setProperty("--video-scale", String(videoScale));
      stage.style.setProperty("--video-x", `${videoX}%`);
      stage.style.setProperty("--video-y", `${videoY}%`);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${percent}%`;
      }

      if (scrollPromptRef.current) {
        scrollPromptRef.current.style.opacity = progress > 0.04 ? "0" : "1";
      }

      if (SHOW_TIMING_DEBUG) {
        if (debugProgressRef.current) {
          debugProgressRef.current.textContent = progress.toFixed(3);
        }

        if (debugTargetTimeRef.current) {
          debugTargetTimeRef.current.textContent = `${targetTime.toFixed(3)}s`;
        }

        if (debugCurrentTimeRef.current) {
          debugCurrentTimeRef.current.textContent = video
            ? `${video.currentTime.toFixed(3)}s`
            : "n/a";
        }

        if (debugChapterRef.current) {
          debugChapterRef.current.textContent =
            STORY_CHAPTERS[activeSceneRef.current].label;
        }
      }
    };

    const updateScene = (targetTime: number) => {
      const nextScene = getChapterIndexForTime(
        targetTime,
        durationRef.current,
      );

      if (nextScene !== activeSceneRef.current) {
        activeSceneRef.current = nextScene;
        setActiveScene(nextScene);
      }
    };

    const update = () => {
      frameRef.current = null;

      if (reducedMotionRef.current) {
        updateScene(VIDEO_START_TIME);
        setProgress(0, VIDEO_START_TIME, 0);

        if (video && hasMetadataRef.current) {
          video.currentTime = VIDEO_START_TIME;
        }

        return;
      }

      // Progress is measured against this story section, not the full page.
      const rect = section.getBoundingClientRect();
      const scrollDistance = section.offsetHeight - window.innerHeight;
      const progress =
        scrollDistance > 0 ? clamp(-rect.top / scrollDistance) : 0;
      const endTime = Math.max(durationRef.current - 0.05, VIDEO_START_TIME);
      const targetTime =
        VIDEO_START_TIME + progress * (endTime - VIDEO_START_TIME);
      const nextScene = getChapterIndexForTime(
        targetTime,
        durationRef.current,
      );
      const localProgress = getLocalChapterProgress(
        targetTime,
        STORY_CHAPTERS[nextScene],
        durationRef.current,
      );

      targetTimeRef.current = targetTime;
      updateScene(targetTime);
      setProgress(progress, targetTime, localProgress);

      // Tiny deltas are ignored to avoid noisy seek work while scrolling.
      if (
        video &&
        hasMetadataRef.current &&
        Math.abs(video.currentTime - targetTime) > MIN_TIME_DELTA
      ) {
        video.currentTime = targetTime;
      }
    };

    const scheduleUpdate = () => {
      if (frameRef.current !== null) {
        return;
      }

      frameRef.current = requestAnimationFrame(update);
    };

    const handleMetadata = () => {
      if (!video) {
        return;
      }

      durationRef.current = Number.isFinite(video.duration)
        ? video.duration
        : VIDEO_START_TIME;
      hasMetadataRef.current = true;
      video.currentTime = VIDEO_START_TIME;
      scheduleUpdate();
    };

    video?.addEventListener("loadedmetadata", handleMetadata);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    if (video && video.readyState >= 1) {
      handleMetadata();
    } else {
      scheduleUpdate();
    }

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      video?.removeEventListener("loadedmetadata", handleMetadata);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [hasMounted]);

  const scene = scenes[activeScene];
  const activeChapter = STORY_CHAPTERS[activeScene];
  const activeTheme = CHAPTER_THEMES[activeChapter.id];
  const showMissingVideo = !videoExists || hasVideoError;

  const handleChapterSelect = (chapterIndex: number) => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const duration = durationRef.current;
    const chapter = STORY_CHAPTERS[chapterIndex];
    const timelineEnd = STORY_CHAPTERS[STORY_CHAPTERS.length - 1].startTime;
    const hasVideoMetadata = hasMetadataRef.current;
    const endTime = hasVideoMetadata
      ? Math.max(duration - 0.05, VIDEO_START_TIME)
      : timelineEnd;
    const targetTime = hasVideoMetadata
      ? Math.min(chapter.startTime, endTime)
      : chapter.startTime;
    const progress =
      hasVideoMetadata && endTime > VIDEO_START_TIME
        ? clamp((targetTime - VIDEO_START_TIME) / (endTime - VIDEO_START_TIME))
        : clamp(chapterIndex / (STORY_CHAPTERS.length - 1));

    activeSceneRef.current = chapterIndex;
    targetTimeRef.current = targetTime;
    setActiveScene(chapterIndex);

    if (video && hasMetadataRef.current) {
      video.currentTime = targetTime;
    }

    if (!section) {
      return;
    }

    const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 0);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const targetScroll = sectionTop + scrollDistance * progress;
    const behavior: ScrollBehavior = reducedMotionRef.current
      ? "auto"
      : "smooth";
    const startingScroll = window.scrollY;

    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: targetScroll,
        behavior,
      });
    });

    window.setTimeout(() => {
      if (Math.abs(window.scrollY - startingScroll) < 2) {
        window.scrollTo({
          top: targetScroll,
          behavior: "auto",
        });
      }
    }, 180);
  };

  return (
    <main data-video-home className="bg-[#120f0e] text-[#fffaf4]">
      <section
        ref={sectionRef}
        className="video-story-section relative bg-[#120f0e]"
        style={
          {
            "--desktop-story-height": DESKTOP_STORY_HEIGHT,
            "--mobile-story-height": MOBILE_STORY_HEIGHT,
          } as React.CSSProperties
        }
      >
        <div
          ref={stageRef}
          className="video-stage sticky top-0 h-screen overflow-hidden"
          data-chapter={activeChapter.id}
          style={
            {
              "--theme-overlay": activeTheme.overlay,
              "--theme-accent": activeTheme.accent,
              "--theme-text": activeTheme.text,
              "--theme-veil": activeTheme.veil,
            } as React.CSSProperties
          }
        >
          <div className="absolute inset-0 z-0 overflow-hidden bg-[#efe6dc]">
            {showMissingVideo ? (
              <div className="absolute inset-0 flex items-center justify-center bg-[#241d1a] px-6">
                <div className="max-w-lg rounded-2xl border border-[#f3dac5]/30 bg-[#fff7ee]/90 p-6 text-[#292326] shadow-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8c4059]">
                    Development asset missing
                  </p>
                  <p className="mt-4 text-lg font-semibold">
                    Add the cinematic MP4 at public/videos/serum-home.mp4.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#655a55]">
                    This route remains usable while the video asset is missing.
                  </p>
                </div>
              </div>
            ) : hasMounted ? (
              <video
                ref={videoRef}
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                onError={() => setHasVideoError(true)}
                className="absolute inset-0 h-full w-full object-cover pointer-events-none will-change-transform"
                style={
                  {
                    objectPosition: `var(--video-position, ${DESKTOP_OBJECT_POSITION})`,
                    transform:
                      "translate3d(var(--video-x, 0%), var(--video-y, 0%), 0) scale(var(--video-scale, 1.03))",
                  } as React.CSSProperties
                }
              >
                <source src={videoPath} type="video/mp4" />
              </video>
            ) : (
              <div className="absolute inset-0" aria-hidden="true" />
            )}
          </div>

          <div
            className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_68%_24%,rgba(255,238,208,0.32),transparent_24%),radial-gradient(circle_at_20%_78%,rgba(130,105,72,0.2),transparent_28%),linear-gradient(90deg,var(--theme-veil)_0%,rgba(16,13,12,0.46)_32%,rgba(16,13,12,0.1)_68%)] transition-colors duration-300"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(14,11,10,0.7)_0%,rgba(14,11,10,0.1)_44%,var(--theme-overlay)_100%)] transition-colors duration-300 sm:bg-[linear-gradient(0deg,rgba(14,11,10,0.42)_0%,rgba(14,11,10,0.06)_48%,var(--theme-overlay)_100%)]"
            aria-hidden="true"
          />
          <div className="video-grain absolute inset-0 z-10" aria-hidden="true" />

          <div
            className="pointer-events-none absolute -left-24 bottom-20 z-20 h-72 w-72 rounded-full bg-[#d6b27e]/18 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-[-5rem] top-20 z-20 h-80 w-80 rounded-full bg-[#f2d8bd]/20 blur-3xl"
            aria-hidden="true"
          />

          <header className="absolute left-0 top-0 z-50 w-full">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
              <Link
                href="/video-home"
                className="rounded-full border border-[#fff7ee]/14 bg-[#211916]/40 px-4 py-2 text-base font-semibold tracking-tight text-white shadow-sm backdrop-blur-md"
              >
                Lumière Skin
              </Link>

              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  href="/login"
                  className="rounded-full border border-[#fff7ee]/12 bg-[#211916]/36 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-[#fff7ee]/16"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-[#f2d8bd] px-4 py-2 text-sm font-semibold text-[#2a201c] shadow-lg shadow-black/15 transition hover:bg-[#ffe2c2] sm:px-5"
                >
                  Start your profile
                </Link>
              </div>
            </nav>
          </header>

          <ChapterRail
            activeScene={activeScene}
            onChapterSelect={handleChapterSelect}
          />

          <div className="pointer-events-none absolute inset-0 z-30">
            {activeScene === 1 ? <IngredientCards /> : null}
            {activeScene === 2 ? <RoutinePanel /> : null}
            {activeScene === 3 ? <AnalysisPanel /> : null}
          </div>

          <div className="relative z-40 flex h-full items-end px-5 pb-24 pt-28 sm:items-center sm:px-10 sm:pb-14">
            {activeScene === 0 ? <EditorialHero scene={scene} /> : null}
            {activeScene === 4 ? <FinalPanel scene={scene} /> : null}
          </div>

          {isReducedMotion ? (
            <p className="absolute bottom-8 left-1/2 z-40 w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 rounded-full bg-[#fff7ee]/82 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#4f413b] backdrop-blur-md">
              Reduced motion mode
            </p>
          ) : (
            <div
              id="story-progress"
              className="absolute bottom-7 left-5 right-5 z-40 sm:left-10 sm:right-10"
            >
              <p
                ref={scrollPromptRef}
                className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/75 transition-opacity duration-700"
              >
                Scroll to explore
              </p>
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 overflow-hidden bg-white/24">
                  <div
                    ref={progressBarRef}
                    className="h-full origin-left scale-x-0 bg-[#f2d8bd]"
                  />
                </div>
                <span
                  ref={progressTextRef}
                  className="w-10 text-right text-xs font-semibold text-white/80"
                >
                  0%
                </span>
              </div>
            </div>
          )}

          {SHOW_TIMING_DEBUG ? (
            <div className="pointer-events-none absolute bottom-24 right-5 z-50 rounded-xl border border-white/15 bg-black/55 p-3 text-[11px] leading-5 text-white/80 backdrop-blur-md">
              <p>
                progress: <span ref={debugProgressRef}>0.000</span>
              </p>
              <p>
                target: <span ref={debugTargetTimeRef}>0.120s</span>
              </p>
              <p>
                actual: <span ref={debugCurrentTimeRef}>0.120s</span>
              </p>
              <p>
                chapter: <span ref={debugChapterRef}>Discover</span>
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <style jsx global>{`
        [data-video-home] .video-story-section {
          height: var(--mobile-story-height);
        }

        @media (min-width: 640px) {
          [data-video-home] .video-story-section {
            height: var(--desktop-story-height);
          }
        }

        [data-video-home] .video-stage {
          --story-progress: 0;
          --scene-progress: 0;
          --video-scale: 1.03;
          --video-x: 0%;
          --video-y: 0%;
          --theme-overlay: rgba(255, 247, 237, 0.18);
          --theme-accent: #d6ad73;
          --theme-text: #fffaf4;
          --theme-veil: rgba(18, 14, 12, 0.74);
        }

        [data-video-home] .video-grain {
          opacity: 0.18;
          mix-blend-mode: soft-light;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
          background-size: 3px 3px;
        }

        [data-video-home] .scene-enter {
          animation: videoSceneEnter 320ms ease both;
        }

        [data-video-home] .floating-card {
          transform: translate3d(
              0,
              calc(var(--card-lift, 0px) * var(--scene-progress, 0)),
              0
            )
            rotate(var(--card-rotate, 0deg)) scale(var(--card-scale, 1));
          animation: videoSceneEnter 320ms ease both;
        }

        [data-video-home] .scan-line {
          animation: scanLine 2.6s ease-in-out infinite;
        }

        @media (max-width: 640px) {
          [data-video-home] video {
            --video-position: ${MOBILE_OBJECT_POSITION};
          }
        }

        @keyframes videoSceneEnter {
          from {
            opacity: 0;
            filter: blur(5px);
            transform: translate3d(0, 16px, 0) scale(0.985);
          }
          to {
            opacity: 1;
            filter: blur(0);
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes scanLine {
          0%,
          100% {
            transform: translateY(-18%);
            opacity: 0;
          }
          18%,
          72% {
            opacity: 0.72;
          }
          86% {
            transform: translateY(115%);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
}

function EditorialHero({ scene }: { scene: StoryScene }) {
  return (
    <section className="scene-enter pointer-events-auto max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0cda8]">
        {scene.eyebrow}
      </p>
      <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
        {scene.headline}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-white/76 sm:text-lg sm:leading-8">
        {scene.description}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/signup"
          className="rounded-full bg-[#f2d8bd] px-6 py-3 text-center font-semibold text-[#2a201c] shadow-xl shadow-black/20 transition hover:bg-[#ffe2c2]"
        >
          Build my profile
        </Link>
        <a
          href="#story-progress"
          className="rounded-full border border-white/35 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur-md transition hover:bg-white/18"
        >
          Explore the story
        </a>
      </div>
    </section>
  );
}

function IngredientCards() {
  return (
    <section
      aria-labelledby="ingredient-chapter"
      className="absolute inset-0"
    >
      <div className="absolute inset-x-5 bottom-24 scene-enter sm:hidden">
        <article className="rounded-2xl border border-white/24 bg-[#fff8ef]/78 p-5 text-[#2d2521] shadow-[0_20px_60px_rgba(20,12,8,0.2)] backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6d32]">
            Decode the formula
          </p>
          <h2 className="mt-3 text-2xl font-semibold">
            Know what is inside your products.
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {ingredientCards.map((card) => (
              <span
                key={card.name}
                className="rounded-full bg-[#ead2ad]/74 px-3 py-1 text-xs font-semibold text-[#4b351d]"
              >
                {card.name}
              </span>
            ))}
          </div>
        </article>
      </div>

      <div className="absolute left-10 top-[18%] hidden max-w-sm scene-enter sm:block">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0cda8]">
          Decode the formula
        </p>
        <h2
          id="ingredient-chapter"
          className="mt-4 text-4xl font-semibold leading-tight text-white"
        >
          Know what is inside your products.
        </h2>
      </div>
      {ingredientCards.map((card, index) => (
        <article
          key={card.name}
          className={`floating-card absolute hidden w-60 rounded-2xl border border-white/28 bg-[#fff8ef]/72 p-5 text-[#2d2521] shadow-[0_24px_70px_rgba(20,12,8,0.22)] backdrop-blur-xl sm:block ${card.className}`}
          style={
            {
              "--card-lift": card.lift,
              "--card-rotate": card.rotate,
              "--card-scale": card.scale,
              animationDelay: `${index * 60}ms`,
            } as React.CSSProperties
          }
        >
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-[#ead2ad] px-3 py-1 text-xs font-semibold text-[#4b351d]">
              {card.status}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#a97743]" />
          </div>
          <h3 className="mt-5 text-2xl font-semibold">{card.name}</h3>
          <p className="mt-2 text-sm leading-6 text-[#66554c]">{card.detail}</p>
        </article>
      ))}
    </section>
  );
}

function RoutinePanel() {
  return (
    <section className="absolute inset-x-5 bottom-24 sm:bottom-auto sm:left-12 sm:right-auto sm:top-[19%] sm:w-[23rem]">
      <div className="scene-enter rounded-3xl border border-[#f2d8bd]/16 bg-[#18201b]/86 p-6 text-[#fff7ea] shadow-[0_30px_90px_rgba(0,0,0,0.38)] backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9d4b8]">
          Build your ritual
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Your morning ritual</h2>
        <div className="relative mt-7 space-y-4">
          <div className="absolute left-5 top-6 h-[calc(100%-3rem)] w-px bg-[#f2d8bd]/20" />
          {routineSteps.map((step, index) => (
            <div
              key={step}
              className="relative flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.055] p-3 shadow-inner scene-enter"
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <span
                className={`z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                  index === 1
                    ? "bg-[#f2d8bd] text-[#263024]"
                    : "bg-[#273126] text-[#e9dcc9]"
                }`}
              >
                {index + 1}
              </span>
              <div>
                <p className="font-semibold">{step}</p>
                <p className="text-xs text-[#d4c8b9]/62">
                  {index === 1 ? "Active step" : "Queued for review"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnalysisPanel() {
  return (
    <section className="absolute inset-x-5 bottom-24 sm:bottom-auto sm:left-12 sm:right-auto sm:top-[20%] sm:w-[25rem]">
      <div className="scene-enter relative overflow-hidden rounded-3xl border border-[#f8dfc7]/18 bg-[#201816]/82 p-5 text-[#fff8ec] shadow-[0_26px_78px_rgba(0,0,0,0.32)] backdrop-blur-xl">
        <div className="scan-line pointer-events-none absolute left-0 top-0 h-24 w-full bg-[linear-gradient(180deg,transparent,rgba(219,171,117,0.2),transparent)]" />
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e1ad70]">
          Personalized insight
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Routine analysis</h2>
        <p className="mt-3 text-sm leading-6 text-[#e9dac8]/74">
          Several moisturizing ingredients support the skin barrier. Two active
          products may need spacing until usage frequency is clear.
        </p>

        <div className="mt-6 space-y-4">
          {findings.map((finding) => (
            <article key={finding.title} className="rounded-2xl bg-white/[0.08] p-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-semibold">{finding.title}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${finding.tone}`}
                >
                  {finding.status}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ead6bf]/18">
                  <div
                    className="h-full rounded-full bg-[#d89d57]"
                    style={{ width: finding.value }}
                  />
                </div>
                <span className="text-xs font-semibold text-[#ead6bf]/74">
                  {finding.value}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalPanel({ scene }: { scene: StoryScene }) {
  return (
    <section className="pointer-events-auto mx-auto w-full max-w-2xl scene-enter sm:ml-auto sm:mr-auto">
      <div className="rounded-[1.75rem] border border-[#f9dfc6]/46 bg-[#fff7ee]/86 p-6 text-center text-[#292326] shadow-[0_30px_110px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c4059]">
          {scene.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
          {scene.headline}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#65564f] sm:text-lg sm:leading-8">
          {scene.description}
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-flex rounded-full bg-[#29221f] px-7 py-3 font-semibold text-white shadow-xl shadow-black/20 transition hover:bg-black"
        >
          Create my profile
        </Link>
      </div>
    </section>
  );
}

function ChapterRail({
  activeScene,
  onChapterSelect,
}: {
  activeScene: number;
  onChapterSelect: (chapterIndex: number) => void;
}) {
  return (
    <>
      <aside className="pointer-events-auto absolute right-8 top-1/2 z-[60] hidden -translate-y-1/2 lg:block">
        <div className="relative py-2">
          <div className="absolute bottom-8 left-[0.85rem] top-8 w-px bg-white/22" />
          <div
            className="absolute left-[0.85rem] top-8 w-px origin-top bg-[#f2d8bd]"
            style={{
              height:
                activeScene === STORY_CHAPTERS.length - 1
                  ? "100%"
                  : `calc(${
                      (activeScene / (STORY_CHAPTERS.length - 1)) * 100
                    }% + (${
                      100 / (STORY_CHAPTERS.length - 1)
                    }% * var(--scene-progress, 0)))`,
            }}
          />
          <ol className="relative space-y-7">
            {STORY_CHAPTERS.map((chapter, index) => (
              <li
                key={chapter.id}
                aria-current={index === activeScene ? "step" : undefined}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => onChapterSelect(index)}
                  className="group flex items-center gap-3 rounded-full pr-2 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-[#f2d8bd]/80"
                  aria-label={`Go to ${chapter.label}`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition ${
                      index === activeScene
                        ? "border-[#f2d8bd] bg-[#f2d8bd] text-[#2a201c]"
                        : "border-white/24 bg-[#221917]/40 text-white/72 group-hover:border-[#f2d8bd]/72 group-hover:text-[#f2d8bd]"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.22em] transition ${
                      index === activeScene
                        ? "text-[#f2d8bd]"
                        : "text-white/48 group-hover:text-white/78"
                    }`}
                  >
                    {chapter.label}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </aside>

      <div className="absolute left-5 right-5 top-[4.75rem] z-40 sm:left-8 sm:right-8 lg:hidden">
        <div className="flex items-center gap-2 rounded-full border border-white/12 bg-[#211916]/38 px-3 py-2 backdrop-blur-md">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f2d8bd]">
            {STORY_CHAPTERS[activeScene].label}
          </span>
          <div className="h-px flex-1 bg-white/20">
            <div
              className="h-full bg-[#f2d8bd]"
              style={{
                width:
                  activeScene === STORY_CHAPTERS.length - 1
                    ? "100%"
                    : `calc(${
                        (activeScene / (STORY_CHAPTERS.length - 1)) * 100
                      }% + (${
                        100 / (STORY_CHAPTERS.length - 1)
                      }% * var(--scene-progress, 0)))`,
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
