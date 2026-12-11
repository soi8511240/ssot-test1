import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./Row.module.css";

// a2ui 전용 (기본 카탈로그 Row 매핑, docs/a2ui.md). 가로 배치 틀, 항목 간격은 고정(--spacing-12)
const rowVariants = cva(styles.row, {
  variants: {
    justify: {
      start: styles.justifyStart,
      center: styles.justifyCenter,
      end: styles.justifyEnd,
      between: styles.justifyBetween,
      around: styles.justifyAround,
      evenly: styles.justifyEvenly,
      stretch: styles.justifyStretch,
    },
    align: {
      start: styles.alignStart,
      center: styles.alignCenter,
      end: styles.alignEnd,
      stretch: styles.alignStretch,
    },
  },
  defaultVariants: {
    justify: "start",
    align: "stretch",
  },
});

type RowProps = React.ComponentProps<"div"> & VariantProps<typeof rowVariants>;

function Row({ className, justify, align, ...props }: RowProps) {
  return (
    <div
      data-slot="row"
      className={cn(rowVariants({ justify, align }), className)}
      {...props}
    />
  );
}

export { Row };
export type { RowProps };
