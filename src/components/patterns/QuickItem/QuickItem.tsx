import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";
import styles from "./QuickItem.module.css";

// Figma QuickItem (Patterns 8:544): 사이드바 '최근 빠른 대화' 항목. state default·hover·active
type QuickItemProps = React.ComponentProps<"button"> & {
  /** 현재 열린 대화 (Figma state=active) → aria-current="page" */
  selected?: boolean;
  /** 자식 요소(예: 링크)에 QuickItem 모양을 입힘 */
  asChild?: boolean;
};

function QuickItem({
  className,
  selected = false,
  asChild = false,
  type,
  ...props
}: QuickItemProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="quick-item"
      aria-current={selected ? "page" : undefined}
      className={cn(styles.quickItem, className)}
      type={asChild ? type : (type ?? "button")}
      {...props}
    />
  );
}

export { QuickItem };
export type { QuickItemProps };
