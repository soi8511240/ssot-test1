import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import styles from "./RemoveButton.module.css";

// Figma RemoveButton (Primitives 100:1117): 20px 삭제(×) 버튼. 탭 닫기 등
type RemoveButtonProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** 아이콘만 있어 화면에 글자가 없으므로 필수입니다. 예: "상담 브리핑 탭 닫기" */
  "aria-label": string;
};

function RemoveButton({
  className,
  type = "button",
  ...props
}: RemoveButtonProps) {
  return (
    <button
      data-slot="remove-button"
      className={cn(styles.removeButton, className)}
      type={type}
      {...props}
    >
      <Icon name="cross-circle" size="sm" aria-hidden />
    </button>
  );
}

export { RemoveButton };
export type { RemoveButtonProps };
