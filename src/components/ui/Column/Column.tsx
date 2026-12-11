import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./Column.module.css";

// a2ui 전용 (기본 카탈로그 Column 매핑, docs/a2ui.md). 세로 배치 틀, 항목 간격은 고정(--spacing-12)
const columnVariants = cva(styles.column, {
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

type ColumnProps = React.ComponentProps<"div"> &
  VariantProps<typeof columnVariants>;

function Column({ className, justify, align, ...props }: ColumnProps) {
  return (
    <div
      data-slot="column"
      className={cn(columnVariants({ justify, align }), className)}
      {...props}
    />
  );
}

export { Column };
export type { ColumnProps };
