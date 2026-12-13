import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui";
import styles from "./CanvasHeader.module.css";

// Figma CanvasHeader (Patterns 82:1985): 캔버스(오른쪽 패널) 상단 헤더 (높이 68).
// 제목 + 유형 Badge / 오른쪽 액션(Figma 기본은 PanelControls)
type CanvasHeaderProps = Omit<
  React.ComponentProps<"header">,
  "title" | "children"
> & {
  /** 캔버스 제목 (Figma title) */
  title: string;
  /** 제목 옆 유형 배지 글자 (Badge tone="brand" shape="square") */
  badge?: string;
  /** 오른쪽 액션 영역. Figma 기본은 `<PanelControls />`. 필요하면 IconToggle·Button(iconOnly)·HeaderSwitch를 앞에 둡니다. */
  actions?: React.ReactNode;
};

function CanvasHeader({
  className,
  title,
  badge,
  actions,
  ...props
}: CanvasHeaderProps) {
  return (
    <header
      data-slot="canvas-header"
      className={cn(styles.header, className)}
      {...props}
    >
      <div className={styles.titleWrap}>
        <h2 className={styles.title}>{title}</h2>
        {badge ? (
          <Badge tone="brand" shape="square">
            {badge}
          </Badge>
        ) : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}

export { CanvasHeader };
export type { CanvasHeaderProps };
