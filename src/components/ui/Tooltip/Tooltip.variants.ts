import { cva } from "class-variance-authority";
import styles from "./Tooltip.module.scss";
import type { Size, Tone } from "@/lib/tokens";

/** 토큰: 공통 size에서 고름 (규칙: docs/component_token.md 1.0) */
export type TooltipSize = Extract<Size, "sm" | "md" | "lg">;
/** 모양 종류 (Tooltip 전용) */
export type TooltipVariant = "default" | "light" | "dark";
/** 의미 색: 공통 tone에서 고름. 주면 variant 색을 덮음 */
export type TooltipTone = Extract<Tone, "success" | "warning" | "danger">;

export const tooltipProviderVariants = cva(styles.tooltipProvider, {
  variants: {
    delay: {
      default: "delay-0",
      fast: "delay-0",
      slow: "delay-300",
    },
  },
  defaultVariants: {
    delay: "default",
  },
});

export const tooltipContentVariants = cva(styles.tooltipContent, {
  variants: {
    variant: {
      default: styles.variantDefault,
      light: styles.variantLight,
      dark: styles.variantDark,
    } satisfies Record<TooltipVariant, string>,
    tone: {
      warning: styles.toneWarning,
      danger: styles.toneDanger,
      success: styles.toneSuccess,
    } satisfies Record<TooltipTone, string>,
    size: {
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
    } satisfies Record<TooltipSize, string>,
    arrow: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
    arrow: true,
  },
});
