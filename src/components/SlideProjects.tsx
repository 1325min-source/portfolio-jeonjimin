type Project = {
  index: string;
  name: string;
  nameKr: string;
  description: string;
  period: string;
  team: string;
  role: string;
  tools: string;
};

const projects: Project[] = [
  {
    index: "01",
    name: "BIMO",
    nameKr: "(비모)",
    description: "아이의 그림이 AI와 함께 캐릭터와\n동화로 자라나는 인터랙티브 동화책 서비스",
    period: "2026. 03-2026. 07",
    team: "4인 / 기여도 30%",
    role: "UI Design",
    tools: "Figma, Illustrator\nAfter Effects",
  },
  {
    index: "02",
    name: "Neoul",
    nameKr: "(너울)",
    description: "휴양지의 바다 무드를 일상에서도\n가볍게 지닐 수 있는 액세서리 브랜드",
    period: "2024. 09-2024. 12",
    team: "개인프로젝트",
    role: "Branding",
    tools: "Figma, Photoshop\nAfter Effects",
  },
  {
    index: "03",
    name: "Sepya",
    nameKr: "(세피야)",
    description: "시간이 지나도 바래지 않고\n깊어지는 색을 담은 컬러 코스메틱 브랜드",
    period: "2026. 07-2026. 11",
    team: "개인프로젝트",
    role: "Branding",
    tools: "Figma, Illustrator\nAfter Effects",
  },
  {
    index: "04",
    name: "Onstage",
    nameKr: "(온스테이지)",
    description: "실제 무대의 긴장감을 미리 경험하는\nXR 발표 연습 서비스",
    period: "2026. 03-2026. 07",
    team: "개인프로젝트",
    role: "XR, UX/UI Design",
    tools: "A-Frame, Blender\nFigma, JavaScript",
  },
];

export default function SlideProjects() {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-[#f8f8f7] overflow-hidden px-[120px] py-[80px]">
      {/* Title — Project with two dots above the "P" and (4) superscript */}
      <div className="flex items-start mb-[60px]">
        <div className="relative">
          {/* Two dots above the "P" — horizontal pair like i-dots */}
          <div className="absolute left-[8px] top-[-14px] flex gap-[4px]">
            <div className="w-[16px] h-[16px] rounded-full bg-[#4f4f4f]" />
            <div className="w-[16px] h-[16px] rounded-full bg-[#4f4f4f]" />
          </div>
          <span className="font-display text-[78px] font-medium text-[#4f4f4f] leading-[0.9] tracking-[-0.05em] block">
            Project
          </span>
        </div>
        <span className="font-display text-[29px] font-medium text-[#707070] leading-[1] tracking-[-0.05em] ml-2 mt-2">
          (4)
        </span>
      </div>

      {/* Table header */}
      <div className="grid grid-cols-[80px_max-content_1fr_220px_200px_180px_200px] gap-x-8 pb-4">
        <div />
        <div />
        <div />
        <span className="font-display text-[28px] font-bold text-[#4f4f4f] leading-[39px] tracking-[-0.05em] text-center">
          Period
        </span>
        <span className="font-display text-[28px] font-bold text-[#4f4f4f] leading-[39px] tracking-[-0.05em] text-center">
          Team
        </span>
        <span className="font-display text-[28px] font-bold text-[#4f4f4f] leading-[39px] tracking-[-0.05em] text-center">
          Role
        </span>
        <span className="font-display text-[28px] font-bold text-[#4f4f4f] leading-[39px] tracking-[-0.05em] text-center">
          Tools
        </span>
      </div>

      {/* Table rows */}
      <div className="flex flex-col">
        {projects.map((p) => (
          <div
            key={p.index}
            className="grid grid-cols-[80px_max-content_1fr_220px_200px_180px_200px] gap-x-8 items-center min-h-[168px]"
          >
            <span className="inline-block font-display text-[32px] font-bold text-[#a39c9d] leading-[45px] tracking-[-0.05em] border-b-[3px] border-[#a39c9d] pb-1 w-fit">
              {p.index}
            </span>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-kr text-[36px] font-semibold text-[#4f4f4f] leading-[50px]">
                {p.name}
              </span>
              <span className="font-kr text-[24px] font-semibold text-[#707070] leading-[34px]">
                {p.nameKr}
              </span>
            </div>
            <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[28px] whitespace-pre-line text-center break-keep">
              {p.description}
            </span>
            <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[28px] text-center">
              {p.period}
            </span>
            <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[28px] text-center">
              {p.team}
            </span>
            <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[28px] text-center">
              {p.role}
            </span>
            <span className="font-kr text-[20px] font-semibold text-[#707070] leading-[28px] whitespace-pre-line text-center">
              {p.tools}
            </span>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <p className="mt-4 text-center font-kr text-[16px] text-[#a39c9d]">
        본 포트폴리오 다수의 이미지는 ChatGPT 혹은 Midjourney로 제작되었습니다.
      </p>
    </div>
  );
}
