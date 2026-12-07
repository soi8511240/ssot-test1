import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./CountBadge.module.css";

// Figma CountBadge (Primitives 23:1051): tone 3종, 높이 20
const countBadgeVariants = cva(styles.countBadge, {
  variants: {
    tone: {
      brand: styles.toneBrand,
      "brand-strong": styles.toneBrandStrong,
      "brand-subtle": styles.toneBrandSubtle,
    },
  },
  defaultVariants: {
    tone: "brand",
  },
});

type CountBadgeProps = Omit<React.ComponentProps<"span">, "children"> &
  VariantProps<typeof countBadgeVariants> & {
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
export type { CountBadgeProps };
