import * as React from "react";
import { cva } from "class-variance-authority";

import type { Shape, Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import styles from "./Badge.module.css";

// 토큰: src/lib/tokens.ts 그대로 씀 (규칙: docs/component_token.md 1.0)
type BadgeTone = Tone;
type BadgeShape = Shape;

// Figma Badge (Primitives 7:47): tone 6 × shape 2
const badgeVariants = cva(styles.badge, {
  variants: {
    tone: {
      ai: styles.toneAi,
      neutral: styles.toneNeutral,
      brand: styles.toneBrand,
      danger: styles.toneDanger,
      warning: styles.toneWarning,
      success: styles.toneSuccess,
    } satisfies Record<BadgeTone, string>,
    // round 높이 24 / square 높이 20
    shape: {
      round: styles.shapeRound,
      square: styles.shapeSquare,
    } satisfies Record<BadgeShape, string>,
  },
  defaultVariants: {
    tone: "neutral",
    shape: "round",
  },
});

type BadgeProps = React.ComponentProps<"span"> & {
  /** 의미 색 (docs/component_token.md 3장) */
  tone?: BadgeTone;
  /** 외형 (docs/component_token.md 6장) */
  shape?: BadgeShape;
};

/** 상태·유형 배지. 누를 수 없는 표시 전용입니다. */
function Badge({
  className,
  tone = "neutral",
  shape = "round",
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-tone={tone}
      data-shape={shape}
      className={cn(badgeVariants({ tone, shape }), className)}
      {...props}
    />
  );
}

export { Badge };
export type { BadgeProps, BadgeTone, BadgeShape };
