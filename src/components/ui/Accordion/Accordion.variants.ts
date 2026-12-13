import { cva } from "class-variance-authority";
import styles from "./Accordion.module.scss";
import type { Size } from "@/lib/tokens";

/** 토큰: 공통 size에서 고름 (규칙: docs/component_token.md 1.0). 안 주면 크기 클래스 없음 */
export type AccordionSize = Extract<Size, "sm" | "md" | "lg">;

export const accordionVariants = cva(styles.accordion, {
  variants: {
    variant: {
      default: "",
      bordered: styles.variantBordered,
      ghost: styles.variantGhost,
    },
    size: {
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
    } satisfies Record<AccordionSize, string>,
  },
  defaultVariants: {
    variant: "default",
  },
});

export const accordionItemVariants = cva(styles.accordionItem, {
  variants: {
    variant: {
      default: "",
      bordered: styles.itemVariantBordered,
      ghost: styles.itemVariantGhost,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const accordionTriggerVariants = cva(styles.accordionTrigger, {
  variants: {
    variant: {
      default: "",
      compact: styles.triggerVariantCompact,
      expanded: styles.triggerVariantExpanded,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const accordionContentVariants = cva(styles.accordionContent, {
  variants: {
    variant: {
      default: "",
      padded: styles.contentVariantPadded,
      minimal: styles.contentVariantMinimal,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
