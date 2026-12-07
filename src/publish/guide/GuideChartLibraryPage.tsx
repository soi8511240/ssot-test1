import {
  Children,
  isValidElement,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";

import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  type GuidePlaygroundControl,
} from "@/publish/guide/GuidePlayground";
import {
  CHART_LIBRARY_INFO,
  type ChartLibraryId,
} from "@/publish/guide/chartLibraryData";

type GuideBoxProps = ComponentProps<typeof GuideBox>;

type GuideChartLibraryInfoProps = {
  id: ChartLibraryId;
};

/** 라이브러리 정보 박스: 추천 이유, GitHub 인기·사용 수, 라이선스(유료 표시) */
function GuideChartLibraryInfo({ id }: GuideChartLibraryInfoProps) {
  const info = CHART_LIBRARY_INFO[id];

  return (
    <section
      aria-label={`${info.name} 정보`}
      className="flex flex-col gap-4 rounded-md border bg-bg-subtle p-4"
    >
      {/* 커스텀 자유도 3위까지만 맨 위에 굵게 표시 */}
      {info.customizeRank ? (
        <p className="font-bold text-text-primary">
          커스텀 자유도 {info.customizeRank.rank}위 · {info.customizeRank.reason}
        </p>
      ) : null}
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="font-semibold text-text-primary">정보</dt>
        <dd className="text-text-primary">{info.reason}</dd>

        <dt className="font-semibold text-text-primary">GitHub 인기</dt>
        <dd className="text-text-primary">
          {info.starRank}위 · Star {info.stars}개
        </dd>

        <dt className="font-semibold text-text-primary">사용 수</dt>
        <dd className="text-text-primary">
          {info.downloadRank}위 · 주간 {info.weeklyDownloads}회
        </dd>

        <dt className="font-semibold text-text-primary">라이선스</dt>
        <dd className={info.isPaid ? "text-status-danger-base" : "text-text-primary"}>
          <span className="flex flex-wrap items-center gap-2">
            {info.isPaid ? (
              <span className="rounded-2xs border border-border-error px-2 text-sm font-semibold text-status-danger-base">
                유료
              </span>
            ) : (
              <span className="rounded-2xs border border-border-brand px-2 text-sm font-semibold text-text-brand">
                무료
              </span>
            )}
            {info.license}
          </span>
          {info.paidNote ? <p className="font-semibold">{info.paidNote}</p> : null}
        </dd>

        {info.caution ? (
          <>
            <dt className="font-semibold text-text-primary">주의할 점</dt>
            <dd className="text-text-primary">{info.caution}</dd>
          </>
        ) : null}

        <dt className="font-semibold text-text-primary">설치 패키지</dt>
        <dd className="text-text-primary">{info.packages.join(", ")}</dd>

        <dt className="font-semibold text-text-primary">링크</dt>
        <dd className="flex flex-wrap gap-4">
          <a
            className="text-status-info-text underline"
            href={info.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-status-info-text underline"
            href={info.docsUrl}
            target="_blank"
            rel="noreferrer"
          >
            공식 문서
          </a>
        </dd>
      </dl>

    </section>
  );
}

type GuideChartNotSupportedProps = {
  /** 지원하지 않는 이유 */
  reason: string;
};

/** 라이브러리가 지원하지 않는 차트 칸에 넣는 안내 (다른 페이지와 칸 순서를 맞추기 위해 둡니다) */
function GuideChartNotSupported({ reason }: GuideChartNotSupportedProps) {
  return (
    <div className="flex h-70 w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed text-sm text-text-primary">
      <p className="font-semibold">이 라이브러리는 지원하지 않음</p>
      <p>{reason}</p>
    </div>
  );
}

type ChartSample = {
  title: string;
  code: string;
  chart: ReactNode;
};

/** Samples 탭의 GuideBox들에서 제목·코드·차트를 꺼냅니다. */
function getChartSamples(children: ReactNode): ChartSample[] {
  return Children.toArray(children)
    .filter(
      (child): child is ReactElement<GuideBoxProps> =>
        isValidElement(child) && child.type === GuideBox,
    )
    .map((child) => ({
      title: child.props.title,
      code: child.props.code ?? "",
      chart: child.props.children,
    }));
}

type ChartLibraryPlaygroundProps = {
  id: ChartLibraryId;
  samples: ChartSample[];
};

/** Chart 라이브러리 Playground: 차트 종류를 바꾸면 미리보기와 코드가 바뀝니다. */
function ChartLibraryPlayground({ id, samples }: ChartLibraryPlaygroundProps) {
  const info = CHART_LIBRARY_INFO[id];
  const firstTitle = samples[0]?.title ?? "";
  const [chartTitle, setChartTitle] = useState(firstTitle);
  const sample = samples.find((item) => item.title === chartTitle) ?? samples[0];

  if (!sample) return null;

  const controls: GuidePlaygroundControl[] = [
    {
      name: "차트 종류",
      type: samples.map((item) => item.title).join(" | "),
      description: `${info.name}로 그린 차트`,
      control: (
        <PlaygroundRadioControl
          label="차트 종류"
          value={sample.title}
          options={samples.map((item) => item.title)}
          onValueChange={setChartTitle}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      description="Controls에서 차트 종류를 바꾸면 미리보기와 코드가 바로 바뀝니다. 차트 샘플은 이벤트 Props가 없어 이벤트 로그는 표시하지 않습니다."
      code={sample.code.trim()}
      controls={controls}
      controlsNote="라이브러리마다 옵션 이름과 형식이 달라 차트 종류만 Controls에 넣었습니다. 세부 옵션은 Samples 탭의 코드를 참고하세요."
      state={{ library: info.name, chart: sample.title }}
      onReset={() => setChartTitle(firstTitle)}
    >
      <div className="w-full">{sample.chart}</div>
    </GuidePlayground>
  );
}

type GuideChartLibraryPageProps = {
  id: ChartLibraryId;
  /** Samples 탭 내용 (GuideBox 목록). Playground 탭도 이 GuideBox들로 만듭니다. */
  children: ReactNode;
};

/** "Chart/N. 라이브러리" 샘플 페이지 공통 틀 (공통 Chart 페이지와 같은 Samples / Playground 탭 구조) */
function GuideChartLibraryPage({ id, children }: GuideChartLibraryPageProps) {
  const info = CHART_LIBRARY_INFO[id];
  const samples = getChartSamples(children);

  return (
    <div className="guide-layout">
      <h1 className="guide-title">
        Chart/{info.order}. {info.name}
      </h1>
      <div className="guide-content">
        <GuideChartLibraryInfo id={id} />
        <GuideSampleTabs playground={<ChartLibraryPlayground id={id} samples={samples} />}>
          {children}
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { GuideChartLibraryInfo, GuideChartLibraryPage, GuideChartNotSupported };
