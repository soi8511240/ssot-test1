import * as React from "react";
import { Separator as SeparatorPrimitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./Divider.module.css";

// a2ui 전용 (기본 카탈로그 Divider 매핑, docs/a2ui.md). a2ui axis → orientation
const dividerVariants = cva(styles.divider, {
  variants: {
    orientation: {
      horizontal: styles.horizontal,
      vertical: styles.vertical,
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

type DividerProps = Omit<
  React.ComponentProps<typeof SeparatorPrimitive.Root>,
  "orientation"
> &
  VariantProps<typeof dividerVariants>;

/**
 * 구분선. 기본은 장식(decorative)이라 화면낭독기가 읽지 않습니다.
 * 내용 묶음을 나누는 의미가 있으면 decorative={false}로 role="separator"를 줍니다.
 */
function Divider({
  className,
  orientation,
  decorative = true,
  ...props
}: DividerProps) {
  const resolved = orientation ?? "horizontal";
  return (
    <SeparatorPrimitive.Root
      data-slot="divider"
      orientation={resolved}
      decorative={decorative}
      className={cn(dividerVariants({ orientation: resolved }), className)}
      {...props}
    />
  );
}

export { Divider };
export type { DividerProps };
