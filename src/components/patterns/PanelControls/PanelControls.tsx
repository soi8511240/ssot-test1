import * as React from "react";

import { cn } from "@/lib/utils";
import { IconButton } from "@/components/ui";
import styles from "./PanelControls.module.css";

// Figma PanelControls (Patterns 81:1682): 패널 크게 보기·닫기 IconButton 묶음 (알약형 테두리 + shadow/composer)
type PanelControlsProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 크게 보기(maximize) 버튼을 눌렀을 때 */
  onMaximize?: React.MouseEventHandler<HTMLButtonElement>;
  /** 닫기(cross) 버튼을 눌렀을 때 */
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  /** 크게 보기 버튼의 aria-label */
  maximizeLabel?: string;
  /** 닫기 버튼의 aria-label */
  closeLabel?: string;
};

function PanelControls({
  className,
  onMaximize,
  onClose,
  maximizeLabel = "패널 크게 보기",
  closeLabel = "패널 닫기",
  "aria-label": ariaLabel = "패널 제어",
  ...props
}: PanelControlsProps) {
  return (
    <div
      data-slot="panel-controls"
      role="group"
      aria-label={ariaLabel}
      className={cn(styles.panelControls, className)}
      {...props}
    >
      <IconButton
        icon="maximize"
        size="sm"
        aria-label={maximizeLabel}
        onClick={onMaximize}
      />
      <IconButton
        icon="cross"
        size="sm"
        aria-label={closeLabel}
        onClick={onClose}
      />
    </div>
  );
}

export { PanelControls };
export type { PanelControlsProps };
