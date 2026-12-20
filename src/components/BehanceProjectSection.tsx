import type { BehanceProject } from "@/data/behanceProjects";

type Props = { project: BehanceProject };

export default function BehanceProjectSection({ project }: Props) {
  return (
    <section id={project.id} className="w-full bg-[#f8f8f7]">
      {/* Overview image (from Figma) — replaces text header */}
      {project.overviewImage && (
        <div className="max-w-[1200px] mx-auto">
          <img
            src={`${project.overviewImage}?v=2`}
            alt={`${project.title} — overview`}
            className="w-full h-auto block"
          />
        </div>
      )}

      {/* Modules — constrained width, no gap between them */}
      <div className="max-w-[1200px] mx-auto flex flex-col">
        {project.modules.map((m, i) =>
          m.type === "image" ? (
            <img
              key={i}
              src={m.src}
              alt={`${project.title} — ${i + 1}`}
              loading="lazy"
              className="w-full h-auto block relative"
              style={{ marginTop: i === 0 ? 0 : -2 }}
            />
          ) : (
            <div key={i} className="w-full relative" style={{ aspectRatio: m.ratio, marginTop: i === 0 ? 0 : -2 }}>
              <iframe
                src={m.src}
                className="w-full h-full border-0 block"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title={`${project.title} — video ${i + 1}`}
              />
            </div>
          )
        )}
      </div>

      {/* Footer link */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-24 pt-8 text-center">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-display text-[14px] text-[#707070] hover:text-[#2a2a2a] border-b border-[#707070]/30 hover:border-[#2a2a2a] transition-colors"
        >
          View on Behance ↗
        </a>
      </div>

      {/* Spacer between projects */}
      <div className="h-[200px]" />
    </section>
  );
}
