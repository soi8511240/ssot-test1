import { GuideBox } from "@/publish/guide/GuideBox";

/** 텍스트 스타일 토큰 (docs/design_token.md 2장, 값은 src/assets/styles/_font.css) */
type TextStyle = {
  /** Tailwind 클래스 (text-{토큰}) */
  className: string;
  /** Figma 텍스트 스타일 이름 */
  figma: string;
  size: number;
  weight: 400 | 700 | 800;
  lineHeight: string;
  letterSpacing: string;
};

const WEIGHT_NAME = { 400: "Regular", 700: "Bold", 800: "ExtraBold" } as const;

const GROUPS: { title: string; items: TextStyle[] }[] = [
  {
    title: "display",
    items: [
      { className: "text-display-large", figma: "display/large", size: 44, weight: 800, lineHeight: "1.4", letterSpacing: "0" },
      { className: "text-display-medium", figma: "display/medium", size: 32, weight: 800, lineHeight: "1.4", letterSpacing: "0" },
      { className: "text-display-small", figma: "display/small", size: 28, weight: 800, lineHeight: "1.4", letterSpacing: "0" },
    ],
  },
  {
    title: "heading",
    items: [
      { className: "text-heading-xlarge", figma: "heading/xlarge", size: 24, weight: 800, lineHeight: "1.4", letterSpacing: "0" },
      { className: "text-heading-large", figma: "heading/large", size: 20, weight: 800, lineHeight: "1.5", letterSpacing: "0" },
      { className: "text-heading-medium", figma: "heading/medium", size: 18, weight: 800, lineHeight: "1.5", letterSpacing: "0" },
      { className: "text-heading-small", figma: "heading/small", size: 16, weight: 800, lineHeight: "1.5", letterSpacing: "0" },
      { className: "text-heading-xsmall", figma: "heading/xsmall", size: 14, weight: 800, lineHeight: "1.5", letterSpacing: "0" },
    ],
  },
  {
    title: "body",
    items: [
      { className: "text-body-xlarge", figma: "body/xlarge", size: 20, weight: 400, lineHeight: "1.5", letterSpacing: "0" },
      { className: "text-body-xlarge-bold", figma: "body/xlarge-bold", size: 20, weight: 700, lineHeight: "1.5", letterSpacing: "0" },
      { className: "text-body-large", figma: "body/large", size: 16, weight: 400, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-large-bold", figma: "body/large-bold", size: 16, weight: 700, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-medium", figma: "body/medium", size: 14, weight: 400, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-medium-bold", figma: "body/medium-bold", size: 14, weight: 700, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-medium-compact", figma: "body/medium-compact", size: 14, weight: 400, lineHeight: "1.3", letterSpacing: "-0.02em" },
      { className: "text-body-medium-bold-compact", figma: "body/medium-bold-compact", size: 14, weight: 700, lineHeight: "1.3", letterSpacing: "-0.02em" },
      { className: "text-body-small", figma: "body/small", size: 13, weight: 400, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-small-bold", figma: "body/small-bold", size: 13, weight: 700, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-xsmall", figma: "body/xsmall", size: 12, weight: 400, lineHeight: "1.5", letterSpacing: "-0.02em" },
      { className: "text-body-xsmall-bold", figma: "body/xsmall-bold", size: 12, weight: 700, lineHeight: "1.5", letterSpacing: "-0.02em" },
    ],
  },
];

const SAMPLE_TEXT = "보험가입설계 NanumSquare Neo 0123";

function SampleFontPage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">Font Samples</h1>
      <div className="guide-content">
        <GuideBox
          title="Typography"
          description={
            <>
              글꼴은 NanumSquare Neo, 굵기는 400·700·800 세 단계입니다. 텍스트 스타일은 Figma
              이름의 <code>/</code>를 <code>-</code>로 바꾼 <code>text-*</code> 클래스로 씁니다(크기·줄
              높이·자간·굵기가 함께 적용). 자간은 Figma -2%를 -0.02em으로 옮긴 값입니다.
            </>
          }
          code={`<h2 className="text-heading-xlarge">페이지 타이틀</h2>
<p className="text-body-medium text-font-g">서브 텍스트</p>

/* CSS module */
font-size: var(--text-body-large-bold);
line-height: var(--text-body-large-bold--line-height);
letter-spacing: var(--text-body-large-bold--letter-spacing);
font-weight: var(--text-body-large-bold--font-weight);`}
        >
          {GROUPS.map((group) => (
            <section key={group.title} className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded bg-box px-2 py-1 text-body-xsmall-bold text-btn-b">
                  {group.title}
                </span>
                <div className="h-px flex-1 bg-line02"></div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.className}
                    className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-6"
                  >
                    <dl className="w-full shrink-0 text-body-small text-font-g lg:w-72">
                      <dt className="text-body-small-bold text-font-b">
                        {item.className}
                      </dt>
                      <dd>
                        {item.size}px · {item.weight} {WEIGHT_NAME[item.weight]} · 줄 높이{" "}
                        {item.lineHeight} · 자간 {item.letterSpacing}
                      </dd>
                      <dd>Figma {item.figma}</dd>
                    </dl>
                    <p className={`min-w-0 break-keep wrap-break-word text-font-b ${item.className}`}>
                      {SAMPLE_TEXT}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </GuideBox>
      </div>
    </div>
  );
}

export { SampleFontPage };
export default SampleFontPage;
