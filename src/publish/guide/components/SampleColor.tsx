import { GuideBox } from "@/publish/guide/GuideBox";

/** 디자인 토큰 미리보기 (docs/design_token.md 1·5~8장, 값은 src/assets/styles/_color.css) */
type Token = { name: string; ref?: string; usage?: string };

const PRIMITIVES: { family: string; steps: string[] }[] = [
  { family: "gray", steps: ["0", "50", "75", "100", "200", "300", "400", "500", "700", "900"] },
  { family: "blue", steps: ["50", "300", "500", "700", "900"] },
  { family: "green", steps: ["50", "300", "400", "500", "700"] },
  { family: "amber", steps: ["50", "500", "700"] },
  { family: "red", steps: ["50", "500", "700"] },
  { family: "alpha", steps: ["black-10"] },
];

const SEMANTIC: { title: string; tokens: Token[] }[] = [
  {
    title: "배경 (bg)",
    tokens: [
      { name: "bg-canvas", ref: "gray-0", usage: "메인 영역·카드·테이블 바디" },
      { name: "bg-subtle", ref: "gray-50", usage: "테이블 헤더·정보 패널" },
      { name: "bg-neutral", ref: "gray-75", usage: "중립 배지" },
      { name: "bg-disabled", ref: "gray-200", usage: "비활성 버튼·토글 배경" },
      { name: "bg-brand", ref: "blue-500", usage: "Primary 버튼·전송 버튼" },
      { name: "bg-brand-strong", ref: "blue-700", usage: "브랜드 강조 배경" },
      { name: "bg-brand-subtle", ref: "blue-50", usage: "사용자 말풍선·AI 배지" },
      { name: "bg-inverse", ref: "gray-900", usage: "아바타" },
      { name: "bg-hover-overlay", ref: "alpha-black-10", usage: "채워진 버튼 hover 레이어" },
    ],
  },
  {
    title: "글자 (text)",
    tokens: [
      { name: "text-primary", ref: "gray-900", usage: "본문·제목" },
      { name: "text-secondary", ref: "gray-700", usage: "보조 텍스트·버튼 라벨·상태 캡션" },
      { name: "text-tertiary", ref: "gray-500", usage: "섹션 라벨·표 헤더·키 라벨" },
      { name: "text-placeholder", ref: "gray-400", usage: "입력창 플레이스홀더" },
      { name: "text-brand", ref: "blue-700", usage: "AI 제안 강조 텍스트" },
      { name: "text-on-brand-subtle", ref: "blue-900", usage: "말풍선 텍스트" },
      { name: "text-inverse", ref: "gray-0", usage: "Primary 버튼·아바타 텍스트" },
      { name: "text-inverse-accent", ref: "green-400" },
    ],
  },
  {
    title: "테두리 (border)",
    tokens: [
      { name: "border-subtle", ref: "gray-75", usage: "카드 안 약한 구분선" },
      { name: "border-default", ref: "gray-100", usage: "구분선·테이블·입력창" },
      { name: "border-strong", ref: "gray-200", usage: "outline 버튼 테두리" },
      { name: "border-brand", ref: "blue-500", usage: "AI 제안 카드 테두리" },
      { name: "border-active", ref: "gray-700", usage: "포커스·선택된 입력 테두리" },
      { name: "border-error", ref: "red-500", usage: "오류 입력 테두리" },
    ],
  },
  {
    title: "아이콘 (icon)",
    tokens: [
      { name: "icon-primary", ref: "gray-900", usage: "진한 아이콘" },
      { name: "icon-default", ref: "gray-700", usage: "기본 아이콘" },
      { name: "icon-subtle", ref: "gray-400", usage: "보조 아이콘 (chevron·메타 정보)" },
      { name: "icon-faint", ref: "gray-200", usage: "비활성·장식용 아이콘" },
      { name: "icon-brand", ref: "blue-700", usage: "브랜드 강조 아이콘 (AI 관련)" },
      { name: "icon-inverse", ref: "gray-0", usage: "브랜드 배경 위 아이콘" },
    ],
  },
  {
    title: "상태 (status)",
    tokens: [
      ...["success", "warning", "danger", "info"].flatMap((status): Token[] =>
        ["base", "text", "bg"].map((role) => ({ name: `status-${status}-${role}` })),
      ),
      { name: "status-success-chart", ref: "green-300" },
    ],
  },
];

const SPACING = [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48];
const RADIUS = [
  { name: "none", value: "0" },
  { name: "2xs", value: "4px" },
  { name: "xs", value: "6px" },
  { name: "sm", value: "8px" },
  { name: "md", value: "12px" },
  { name: "lg", value: "16px" },
  { name: "xl", value: "24px" },
  { name: "full", value: "999px" },
];
const SHADOWS = ["composer", "brand", "neutral"];

function Swatch({ cssVar, label, sub }: { cssVar: string; label: string; sub?: string }) {
  return (
    <div className="rounded-sm border border-border-subtle bg-bg-canvas p-3">
      <div className="h-12 w-full rounded-2xs border border-border-default" style={{ background: `var(${cssVar})` }} />
      <div className="mt-2 text-label-sm-strong text-text-primary">{label}</div>
      {sub && <div className="text-label-sm-regular text-text-tertiary">{sub}</div>}
    </div>
  );
}

function SampleColorPage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">Color Samples</h1>
      <div className="guide-content">
        <GuideBox
          title="semantic 색상"
          description={
            <>
              화면·컴포넌트는 semantic 토큰만 씁니다. Tailwind 클래스는 <code>--color-</code> 다음 이름을 그대로
              붙입니다(<code>bg-bg-canvas</code>, <code>text-text-primary</code>, <code>border-border-default</code>). 색상
              모드는 라이트 하나라 다크모드 스위치를 켜도 색이 바뀌지 않습니다.
            </>
          }
          code={`<div className="bg-bg-subtle text-text-primary border border-border-default" />
<span className="bg-status-success-bg text-status-success-text" />

/* CSS module */
color: var(--color-text-secondary);
background-color: var(--color-bg-brand);`}
        >
          {SEMANTIC.map((group) => (
            <section key={group.title} className="space-y-3">
              <h2 className="text-label-md-strong text-text-primary">{group.title}</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.tokens.map((token) => (
                  <Swatch
                    key={token.name}
                    cssVar={`--color-${token.name}`}
                    label={`--color-${token.name}`}
                    sub={[token.ref, token.usage].filter(Boolean).join(" · ")}
                  />
                ))}
              </div>
            </section>
          ))}
        </GuideBox>

        <GuideBox
          title="primitive 색상"
          description="원래 색 값입니다. 화면·컴포넌트에서 직접 쓰지 않고 semantic 토큰이 참조합니다(Tailwind 클래스 없음)."
          code={`/* src/assets/styles/_color.css */
:root {
  --color-blue-500: #2378e7;
}
@theme static {
  --color-bg-brand: var(--color-blue-500);
}`}
        >
          {PRIMITIVES.map((row) => (
            <div key={row.family} className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
              {row.steps.map((step) => (
                <Swatch key={step} cssVar={`--color-${row.family}-${step}`} label={`${row.family}-${step}`} />
              ))}
            </div>
          ))}
        </GuideBox>

        <GuideBox
          title="간격 · 모서리 · 그림자 · 그라데이션"
          description={
            <>
              간격은 Figma 12단계만 씁니다. CSS 변수 숫자는 px, Tailwind 숫자는 4px 단위입니다(<code>--spacing-16</code> ={" "}
              <code>p-4</code>). 모서리는 Tailwind 기본 단계 대신 Figma 8단계를 씁니다(<code>rounded-md</code> = 12px).
            </>
          }
          code={`<div className="gap-3 p-4 rounded-md shadow-neutral" />

/* CSS module */
padding: var(--spacing-16);
border-radius: var(--radius-md);
height: var(--size-control-lg);
background: var(--gradient-brand);`}
        >
          <div className="space-y-2">
            {SPACING.map((value) => (
              <div key={value} className="flex items-center gap-4">
                <span className="w-28 shrink-0 text-label-sm-regular text-text-tertiary">--spacing-{value}</span>
                <span className="h-3 bg-bg-brand" style={{ width: `var(--spacing-${value})` }} />
                <span className="text-label-sm-regular text-text-tertiary">{value}px</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {RADIUS.map((item) => (
              <div key={item.name} className="flex flex-col items-center gap-2">
                <div
                  className="size-16 border border-border-strong bg-bg-subtle"
                  style={{ borderRadius: `var(--radius-${item.name})` }}
                />
                <span className="text-label-sm-regular text-text-tertiary">
                  rounded-{item.name} · {item.value}
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {SHADOWS.map((name) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <div className="h-16 w-full rounded-sm bg-bg-canvas" style={{ boxShadow: `var(--shadow-${name})` }} />
                <span className="text-label-sm-regular text-text-tertiary">shadow-{name}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-2">
              <div className="h-16 w-full rounded-sm" style={{ background: "var(--gradient-brand)" }} />
              <span className="text-label-sm-regular text-text-tertiary">--gradient-brand</span>
            </div>
          </div>
        </GuideBox>
      </div>
    </div>
  );
}

export { SampleColorPage };
export default SampleColorPage;
