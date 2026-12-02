"use client";

import { useEffect, useState, type ReactNode } from "react";

const SLIDE_W = 1920;
const SLIDE_H = 1080;

type CarouselProps = {
  slides: ReactNode[];
};

export default function Carousel({ slides }: CarouselProps) {
  const [current, setCurrent] = useState(0);
  const [scale, setScale] = useState(1);
  const total = slides.length;

  const goPrev = () => setCurrent((c) => (c === 0 ? total - 1 : c - 1));
  const goNext = () => setCurrent((c) => (c === total - 1 ? 0 : c + 1));

  useEffect(() => {
    const updateScale = () => {
      const sx = window.innerWidth / SLIDE_W;
      const sy = window.innerHeight / SLIDE_H;
      setScale(Math.min(sx, sy));
    };
    updateScale();
    window.addEventListener("resize", updateScale);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", updateScale);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f8f8f7]">
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="w-screen h-screen shrink-0 flex items-center justify-center overflow-hidden"
          >
            <div
              style={{
                width: SLIDE_W,
                height: SLIDE_H,
                transform: `scale(${scale})`,
                transformOrigin: "center center",
                flexShrink: 0,
              }}
            >
              {slide}
            </div>
          </div>
        ))}
      </div>

      {/* Left button */}
      <button
        onClick={goPrev}
        aria-label="이전 슬라이드"
        className="group fixed left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-[#4f4f4f]/15 hover:bg-white hover:border-[#4f4f4f]/40 transition-all flex items-center justify-center shadow-sm"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="text-[#4f4f4f] group-hover:text-[#2a2a2a] transition-colors"
        >
          <path
            d="M12.5 15L7.5 10L12.5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Right button */}
      <button
        onClick={goNext}
        aria-label="다음 슬라이드"
        className="group fixed right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-[#4f4f4f]/15 hover:bg-white hover:border-[#4f4f4f]/40 transition-all flex items-center justify-center shadow-sm"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="text-[#4f4f4f] group-hover:text-[#2a2a2a] transition-colors"
        >
          <path
            d="M7.5 5L12.5 10L7.5 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Page indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#4f4f4f]/15">
        <span className="font-mono text-[14px] font-medium text-[#2a2a2a] tabular-nums">
          {String(current + 1).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`${i + 1}번 슬라이드로 이동`}
              className={`h-1.5 rounded-full transition-all ${
                i === current
                  ? "w-6 bg-[#2a2a2a]"
                  : "w-1.5 bg-[#4f4f4f]/30 hover:bg-[#4f4f4f]/60"
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-[14px] font-medium text-[#707070] tabular-nums">
          {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
