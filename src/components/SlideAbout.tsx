import Image from "next/image";

type Row = { period: string; label: string };

const education: Row[] = [
  { period: "2022. 03-2027. 02", label: "서울여자대학교 첨단미디어디자인전공" },
  { period: "2019. 03-2022. 02", label: "서강고등학교 졸업" },
];

const experience: Row[] = [
  { period: "2024. 08-2025. 02", label: "서울여자대학교 / 슈니커즈 6기" },
  { period: "2023. 07-2026. 10", label: "서울특별시 교육청, kT / 랜선야학 & 코딩 멘토링 멘토" },
  { period: "2023. 12", label: "KT AI 코딩공모전 (장려상) : TEAM" },
  { period: "2022. 12-2023. 05", label: "서울여자대학교 첨단미디어디자인전공 비상대책부위원장" },
  { period: "2022. 04-2022. 12", label: "서울여자대학교 / 슈먼북 멘토" },
  { period: "2022. 05-2022. 09", label: "서울여자대학교 / 슈퍼바이저 4기" },
];

const licenses: Row[] = [
  { period: "2023. 09. 15", label: "GTQ 그래픽자격기술 1급" },
];

function Section({
  index,
  title,
  rows,
  single,
}: {
  index: string;
  title: string;
  rows?: Row[];
  single?: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline gap-[40px] mb-2">
        <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[40px]">
          ({index})
        </span>
        <span className="font-display text-[28px] font-semibold text-[#4f4f4f] leading-[48px] tracking-[-0.05em]">
          {title}
        </span>
      </div>
      {rows && (
        <div className="ml-[81px] flex flex-col">
          {rows.map((row, i) => (
            <div key={i} className="flex items-baseline gap-10">
              <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[40px] w-[220px] shrink-0">
                {row.period}
              </span>
              <span className="font-kr text-[20px] font-semibold text-[#3c3c3c] leading-[40px]">
                {row.label}
              </span>
            </div>
          ))}
        </div>
      )}
      {single && (
        <span className="ml-[81px] font-kr text-[20px] font-semibold text-[#707070] leading-[40px]">
          {single}
        </span>
      )}
    </div>
  );
}

export default function SlideAbout() {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-[#f8f8f7] overflow-hidden px-[120px] py-[80px]">
      {/* Header */}
      <div className="flex justify-between items-start mb-[28px]">
        <span className="font-display text-[40px] font-semibold text-[#4f4f4f] leading-[1.1] tracking-[-0.05em]">
          JEON JI MIN
        </span>
        <span className="font-display text-[20px] font-medium text-[#707070] leading-[28px] tracking-[-0.05em] whitespace-pre-line text-right">
          © 2026 JEON JI MIN
        </span>
      </div>

      {/* Divider — short horizontal line between title and subtitle */}
      <div className="h-[3px] w-[44px] bg-[#4f4f4f] mb-[28px]" />

      {/* Subtitle */}
      <div className="mb-[40px]">
        <span className="font-kr text-[24px] font-medium text-[#707070] leading-[1.4]">
          사람의 시선에서 출발해 브랜드 경험을 설계하는 브랜드디자이너
        </span>
      </div>

      {/* Two-column content — gap 280px matches Figma right-column start x=994 */}
      <div className="grid grid-cols-[594px_1fr] gap-[280px]">
        {/* Left: photo (transparent bg) with name/birth overlay on right side — Figma positions */}
        <div className="relative">
          <div className="relative w-[594px] h-[821px]">
            <Image
              src="/images/profile.png"
              alt="JEON JI MIN"
              fill
              priority
              className="object-contain"
            />
          </div>
          {/* Name block — three lines, center-aligned, spaced from photo (Figma) */}
          <div className="absolute flex flex-col items-center gap-1" style={{ left: 490, top: 290 }}>
            <span className="font-kr text-[32px] font-medium text-[#2a2a2a] leading-[1.2] whitespace-nowrap">
              전지민
            </span>
            <span className="font-display text-[28px] font-semibold text-[#b8b5b0] leading-[1.2] tracking-[-0.05em] whitespace-nowrap">
              田智旼
            </span>
            <span className="font-display text-[28px] font-semibold text-[#4f4f4f] leading-[1.2] tracking-[-0.05em] whitespace-nowrap">
              (2003. 02. 02)
            </span>
          </div>
        </div>

        {/* Right: sections */}
        <div className="flex flex-col gap-[24px]">
          <Section index="01" title="Education" rows={education} />
          <Section index="02" title="Experience" rows={experience} />
          <Section index="03" title="Licenses" rows={licenses} />
          <Section
            index="04"
            title="Skills"
            single="Figma, Photoshop, illustrator, After effect, Premiere Pro, Cinema 4d"
          />
        </div>
      </div>
    </div>
  );
}
