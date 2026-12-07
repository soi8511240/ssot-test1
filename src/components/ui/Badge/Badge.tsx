import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./Badge.module.css";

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
    },
    // capsule 높이 24 / box 높이 20
    shape: {
      capsule: styles.shapeCapsule,
      box: styles.shapeBox,
    },
  },
  defaultVariants: {
    tone: "neutral",
    shape: "capsule",
  },
});

type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;
type BadgeShape = NonNullable<VariantProps<typeof badgeVariants>["shape"]>;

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
  shape = "capsule",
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
