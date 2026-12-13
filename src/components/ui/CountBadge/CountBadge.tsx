import * as React from "react";
import { cva } from "class-variance-authority";

import type { Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import styles from "./CountBadge.module.css";

// 토큰: 공통 tone brand + CountBadge 전용 강도 값 (docs/component_token.md 1.0·3장, CountBadge.md)
type CountBadgeTone = Extract<Tone, "brand"> | "brand-strong" | "brand-subtle";

// Figma CountBadge (Primitives 23:1051): tone 3종, 높이 20
const countBadgeVariants = cva(styles.countBadge, {
  variants: {
    tone: {
      brand: styles.toneBrand,
      "brand-strong": styles.toneBrandStrong,
      "brand-subtle": styles.toneBrandSubtle,
    } satisfies Record<CountBadgeTone, string>,
  },
  defaultVariants: {
    tone: "brand",
  },
});

type CountBadgeProps = Omit<React.ComponentProps<"span">, "children"> & {
    /** 의미 색 (CountBadge.md) */
    tone?: CountBadgeTone;
    /** 표시할 숫자 (Figma `count`) */
    count: number | string;
  };

function CountBadge({
  className,
  tone = "brand",
  count,
  ...props
}: CountBadgeProps) {
  return (
    <span
      data-slot="count-badge"
      data-tone={tone}
      className={cn(countBadgeVariants({ tone }), className)}
      {...props}
    >
      {count}
    </span>
  );
}

export { CountBadge };
export type { CountBadgeProps, CountBadgeTone };
