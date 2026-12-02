"use client";

import { useEffect, useState } from "react";

type NavItem = { id: string; label: string };

export default function SectionNav({ items }: { items: NavItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    // Behance project IDs (everything except the first "top" item)
    const projectIds = items.slice(1).map((it) => it.id);

    const updateActive = () => {
      // Find first project section where top < 40% of viewport
      const vh = window.innerHeight;
      const threshold = vh * 0.4;
      let current: string | null = null;

      for (const id of projectIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // Section is considered "current" if its top is past the threshold line
        if (rect.top <= threshold && rect.bottom > threshold) {
          current = id;
          break;
        }
      }

      // Fallback: if no project section is in the active band, check if any project
      // section's top is above 0 (i.e. we've scrolled past it)
      if (!current) {
        for (let i = projectIds.length - 1; i >= 0; i--) {
          const el = document.getElementById(projectIds[i]);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= threshold) {
            current = projectIds[i];
            break;
          }
        }
      }

      // If still nothing, we're above all project sections → "View all" (first item)
      setActiveId(current ?? items[0].id);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [items]);

  const handleClick = (id: string) => {
    if (id === items[0].id) {
      // "View all" scrolls to very top
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Project navigation"
      className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-5"
    >
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="group flex items-center gap-3 cursor-pointer"
            aria-label={`Go to ${item.label}`}
          >
            <span
              className={`font-display text-[13px] tracking-[-0.02em] transition-all ${
                isActive
                  ? "opacity-100 text-[#2a2a2a]"
                  : "opacity-0 group-hover:opacity-70 text-[#4f4f4f]"
              }`}
            >
              {item.label}
            </span>
            <span
              className={`inline-block rounded-full transition-all border ${
                isActive
                  ? "w-3 h-3 bg-[#2a2a2a] border-[#2a2a2a]"
                  : "w-2.5 h-2.5 bg-white/70 border-[#4f4f4f]/40 group-hover:border-[#2a2a2a]"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
