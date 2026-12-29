"use client";

import { useEffect, useState } from "react";
import SlideCover from "@/components/SlideCover";
import SlideAbout from "@/components/SlideAbout";
import SlideProjects from "@/components/SlideProjects";
import BehanceProjectSection from "@/components/BehanceProjectSection";
import SectionNav from "@/components/SectionNav";
import { behanceProjects } from "@/data/behanceProjects";

const SLIDE_W = 1920;
const SLIDE_H = 1080;
const SLIDE_MAX_PX = 1200;

const slides = [SlideCover, SlideAbout, SlideProjects];

export default function Home() {
  const [scale, setScale] = useState(SLIDE_MAX_PX / SLIDE_W);

  useEffect(() => {
    const update = () =>
      setScale(Math.min(window.innerWidth, SLIDE_MAX_PX) / SLIDE_W);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const displayW = SLIDE_W * scale;
  const displayH = SLIDE_H * scale;

  return (
    <main className="w-full">
      <div id="top" />
      {/* Fixed-aspect 1920x1080 slides — each takes full viewport height, content centered */}
      {slides.map((Slide, i) => (
        <section
          key={i}
          className="w-full h-screen flex items-center justify-center overflow-hidden"
        >
          <div
            className="overflow-hidden"
            style={{ width: displayW, height: displayH }}
          >
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                width: SLIDE_W,
                height: SLIDE_H,
              }}
            >
              <Slide />
            </div>
          </div>
        </section>
      ))}

      {/* Behance project sections — order: BIMO → Neoul → Sepya → Onstage */}
      {["bimo", "neoul", "sepya", "onstage"].map((id) => {
        const project = behanceProjects.find((p) => p.id === id);
        return project ? (
          <BehanceProjectSection key={project.id} project={project} />
        ) : null;
      })}

      {/* Floating section navigation */}
      <SectionNav
        items={[
          { id: "top", label: "View all" },
          { id: "bimo", label: "BIMO" },
          { id: "neoul", label: "Neoul" },
          { id: "sepya", label: "Sepya" },
          { id: "onstage", label: "Onstage" },
        ]}
      />
    </main>
  );
}
