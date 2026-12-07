import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./CountButton.module.css";

// Figma CountButton (Primitives 118:1574): 글자 + 숫자 배지. 예: '설계이력 2'
type CountButtonProps = React.ComponentProps<"button"> & {
  /** 글자 뒤 배지에 보일 숫자 */
  count: number | string;
};

function CountButton({
  className,
  count,
  type = "button",
  children,
  ...props
}: CountButtonProps) {
  return (
    <button
      data-slot="count-button"
      className={cn(styles.countButton, className)}
      type={type}
      {...props}
    >
      {children}
      <span className={styles.count}>{count}</span>
    </button>
  );
}

export { CountButton };
export type { CountButtonProps };
