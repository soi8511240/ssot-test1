import { GuideBox } from "@/publish/guide/GuideBox";

/** 텍스트 스타일 토큰 (docs/design_token.md 2장, 값은 src/assets/styles/_font.css) */
type TextStyle = {
  /** Tailwind 클래스 (text-{토큰}) */
  className: string;
  /** Figma 텍스트 스타일 이름 */
  figma: string;
  size: number;
  weight: 350 | 400 | 500 | 700;
  lineHeight: string;
};

const WEIGHT_NAME = { 350: "DemiLight", 400: "Regular", 500: "Medium", 700: "Bold" } as const;

const WEIGHTS = [
  { className: "font-demilight", weight: 350 },
  { className: "font-regular", weight: 400 },
  { className: "font-medium", weight: 500 },
  { className: "font-bold", weight: 700 },
] as const;

const GROUPS: { title: string; items: TextStyle[] }[] = [
  {
    title: "display",
    items: [
      { className: "text-display-md-regular", figma: "display/md-regular", size: 32, weight: 400, lineHeight: "1.3" },
      { className: "text-display-md-heavy", figma: "display/md-heavy", size: 32, weight: 700, lineHeight: "1.3" },
      { className: "text-display-sm-strong", figma: "display/sm-strong", size: 24, weight: 500, lineHeight: "1.4" },
    ],
  },
  {
    title: "heading",
    items: [
      { className: "text-heading-md-light", figma: "heading/md-light", size: 18, weight: 350, lineHeight: "1.42" },
      { className: "text-heading-md-strong", figma: "heading/md-strong", size: 18, weight: 500, lineHeight: "1.42" },
      { className: "text-heading-md-heavy", figma: "heading/md-heavy", size: 18, weight: 700, lineHeight: "1.42" },
    ],
  },
  {
    title: "body",
    items: [
      { className: "text-body-lg-light", figma: "body/lg-light", size: 16, weight: 350, lineHeight: "1.6" },
      { className: "text-body-lg-strong", figma: "body/lg-strong", size: 16, weight: 500, lineHeight: "1.6" },
      { className: "text-body-md-regular", figma: "body/md-regular", size: 14, weight: 400, lineHeight: "1.6" },
      { className: "text-body-md-strong", figma: "body/md-strong", size: 14, weight: 500, lineHeight: "1.6" },
    ],
  },
  {
    title: "label",
    items: [
      { className: "text-label-lg-regular", figma: "label/lg-regular", size: 16, weight: 400, lineHeight: "1.4" },
      { className: "text-label-lg-strong", figma: "label/lg-strong", size: 16, weight: 500, lineHeight: "1.4" },
      { className: "text-label-md-regular", figma: "label/md-regular", size: 14, weight: 400, lineHeight: "1.4" },
      { className: "text-label-md-strong", figma: "label/md-strong", size: 14, weight: 500, lineHeight: "1.4" },
      { className: "text-label-md-heavy", figma: "label/md-heavy", size: 14, weight: 700, lineHeight: "1.4" },
      { className: "text-label-sm-regular", figma: "label/sm-regular", size: 13, weight: 400, lineHeight: "1.4" },
      { className: "text-label-sm-strong", figma: "label/sm-strong", size: 13, weight: 500, lineHeight: "1.4" },
    ],
  },
];

const SAMPLE_TEXT = "보험가입설계 Noto Sans KR 0123";

function SampleFontPage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">Font Samples</h1>
      <div className="guide-content">
        <GuideBox
          title="Font Weight"
          description={
            <>
              글꼴은 Noto Sans KR(가변 글꼴 패키지 <code>@fontsource-variable/noto-sans-kr</code>) 하나이고,
              굵기는 Figma의 네 단계(350·400·500·700)만 씁니다.
            </>
          }
          code={`<p className="font-demilight">350 DemiLight</p>
<p className="font-regular">400 Regular</p>
<p className="font-medium">500 Medium</p>
<p className="font-bold">700 Bold</p>

/* CSS module */
font-family: var(--font-family-base);
font-weight: var(--font-weight-medium);`}
        >
          <div className="grid grid-cols-1 gap-2">
            {WEIGHTS.map((item) => (
              <div key={item.className} className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-6">
                <dl className="w-full shrink-0 text-label-sm-regular text-text-tertiary lg:w-72">
                  <dt className="text-label-sm-strong text-text-primary">{item.className}</dt>
                  <dd>
                    --font-weight-{WEIGHT_NAME[item.weight].toLowerCase()} · {item.weight}
                  </dd>
                </dl>
                <p className={`text-label-lg-regular text-text-primary ${item.className}`}>{SAMPLE_TEXT}</p>
              </div>
            ))}
          </div>
        </GuideBox>

        <GuideBox
          title="Typography"
          description={
            <>
              텍스트 스타일은 Figma 이름 <code>그룹/크기-굵기</code>의 <code>/</code>를 <code>-</code>로 바꾼{" "}
              <code>text-*</code> 클래스로 씁니다(크기·줄 높이·굵기가 함께 적용, 자간 0).
            </>
          }
          code={`<h2 className="text-display-sm-strong">페이지 타이틀</h2>
<p className="text-body-md-regular text-text-tertiary">서브 텍스트</p>

/* CSS module */
font-size: var(--text-label-lg-strong);
line-height: var(--text-label-lg-strong--line-height);
font-weight: var(--text-label-lg-strong--font-weight);`}
        >
          {GROUPS.map((group) => (
            <section key={group.title} className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-2xs bg-bg-subtle px-2 py-1 text-label-sm-strong text-text-primary">
                  {group.title}
                </span>
                <div className="h-px flex-1 bg-border-default"></div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.className}
                    className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-6"
                  >
                    <dl className="w-full shrink-0 text-label-sm-regular text-text-tertiary lg:w-72">
                      <dt className="text-label-sm-strong text-text-primary">
                        {item.className}
                      </dt>
                      <dd>
                        {item.size}px · {item.weight} {WEIGHT_NAME[item.weight]} · 줄 높이 {item.lineHeight}
                      </dd>
                      <dd>Figma {item.figma}</dd>
                    </dl>
                    <p className={`min-w-0 break-keep wrap-break-word text-text-primary ${item.className}`}>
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
