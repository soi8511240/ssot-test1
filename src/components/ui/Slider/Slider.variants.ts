import { cva } from "class-variance-authority";
import styles from "./Slider.module.scss";
import type { Size } from "@/lib/tokens";

/** 토큰: 공통 size에서 고름 (규칙: docs/component_token.md 1.0) */
export type SliderSize = Extract<Size, "sm" | "md" | "lg">;

export const sliderRootVariants = cva(styles.sliderRoot, {
  variants: {
    size: {
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
    } satisfies Record<SliderSize, string>,
  },
  defaultVariants: {
    size: "md",
  },
});
