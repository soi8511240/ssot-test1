// 컴포넌트 토큰 값 목록
// 원본: docs/component_token.md. 값을 바꿀 때는 md를 먼저 고치고 이 파일을 맞춥니다.

/** 의미 색 (component_token.md 3장) */
export const TONES = Object.freeze(["brand", "neutral", "ai", "success", "warning", "danger"] as const);
export type Tone = (typeof TONES)[number];

/** 동작 버튼 시각 스타일 (component_token.md 4장). 그 밖의 컴포넌트 variant는 컴포넌트 문서에서 정의 */
export const ACTION_VARIANTS = Object.freeze(["solid", "soft", "outline", "ghost"] as const);
export type ActionVariant = (typeof ACTION_VARIANTS)[number];

/** 크기 (component_token.md 5장). xs는 Button iconOnly 전용 */
export const SIZES = Object.freeze(["lg", "md", "sm", "xs"] as const);
export type Size = (typeof SIZES)[number];

/** 외형 (component_token.md 6장) */
export const SHAPES = Object.freeze(["round", "square"] as const);
export type Shape = (typeof SHAPES)[number];

/** 안쪽 여백 (component_token.md 10장). 단계 이름은 SIZES와 같은 체계 */
export const PADDINGS = Object.freeze(["xs", "sm", "md", "lg", "xl"] as const);
export type Padding = (typeof PADDINGS)[number];
