export default function SlideCover() {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-[#f8f8f7] overflow-hidden">
      {/* Top-left: (BRAND EXPERIENCE) DESIGNER — Figma left 123, top 23 */}
      <div className="absolute left-[123px] top-[23px] flex items-center gap-3">
        <span className="font-display text-[36px] font-medium text-[#4f4f4f] leading-[72px] tracking-[-0.05em]">
          (BRAND EXPERIENCE)
        </span>
        <span className="font-display text-[64px] font-semibold text-[#4f4f4f] leading-[128px] tracking-[-0.05em]">
          DESIGNER
        </span>
      </div>

      {/* Subtitle — Figma left 67, top 123, nudged right ~25px for Pretendard alignment */}
      <span className="absolute left-[92px] top-[123px] font-kr text-[24px] font-medium text-[#707070] leading-[48px]">
        사람의 시선에서 출발해 브랜드 경험을 설계하는
      </span>

      {/* Top-right: contact */}
      <div className="absolute right-[120px] top-[42px] flex flex-col items-end">
        <span className="font-display text-[32px] font-semibold text-[#4f4f4f] leading-[64px] tracking-[-0.05em]">
          1325min@gmail.com
        </span>
        <span className="font-display text-[24px] font-semibold text-[#4f4f4f] leading-[48px] tracking-[-0.05em]">
          +82 10 4229 4646
        </span>
      </div>

      {/* JEON JI MIN name — Figma: left 676, top 91, full line-heights so glyphs don't overlap DESIGNER */}
      <div className="absolute left-[676px] top-[91px] flex items-center gap-4">
        <span className="font-display text-[96px] font-semibold text-[#2a2a2a] leading-[192px] tracking-[-0.05em]">
          (
        </span>
        <span className="font-display text-[64px] font-semibold text-[#2a2a2a] leading-[128px] tracking-[-0.05em]">
          JEON JI MIN
        </span>
        <span className="font-display text-[96px] font-semibold text-[#2a2a2a] leading-[192px] tracking-[-0.05em]">
          )
        </span>
      </div>

      {/* Bottom-left: Portfolio mark — (2026) at upper-right as superscript */}
      <div className="absolute left-[120px] bottom-[120px] flex items-start">
        <div className="relative">
          {/* Dots positioned over the "P" like an i-dot */}
          <div className="absolute left-[10px] top-[-30px] flex gap-[8px]">
            <div className="w-[38px] h-[38px] rounded-full bg-[#4f4f4f]" />
            <div className="w-[38px] h-[38px] rounded-full bg-[#4f4f4f]" />
          </div>
          <span className="font-display text-[183px] font-medium text-[#4f4f4f] leading-[0.9] tracking-[-0.05em] block">
            Portfolio
          </span>
        </div>
        <span className="font-display text-[68px] font-semibold text-[#494846] leading-[1] tracking-[-0.05em] ml-2 mt-0">
          (2026)
        </span>
      </div>

      {/* Bottom-right: Copyright */}
      <div className="absolute right-[120px] bottom-[120px] flex flex-col items-end">
        <span className="font-display text-[32px] font-medium text-[#4f4f4f] leading-[45px] tracking-[-0.05em]">
          © 2026 JEON JI MIN
        </span>
        <span className="font-display text-[32px] font-medium text-[#4f4f4f] leading-[45px] tracking-[-0.05em]">
          All Rights Reserved
        </span>
      </div>
    </div>
  );
}
