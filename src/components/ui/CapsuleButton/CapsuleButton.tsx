import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import type { IconName } from "../Icon/Icon.types";
import styles from "./CapsuleButton.module.css";

// Figma CapsuleButton (Primitives 81:1675): 알약형, 앞 아이콘 16 + 글자
type CapsuleButtonProps = React.ComponentProps<"button"> & {
  /** 글자 앞 아이콘 이름 */
  icon: IconName;
};

function CapsuleButton({
  className,
  icon,
  type = "button",
  children,
  ...props
}: CapsuleButtonProps) {
  return (
    <button
      data-slot="capsule-button"
      className={cn(styles.capsuleButton, className)}
      type={type}
      {...props}
    >
      <Icon name={icon} size="xs" aria-hidden />
      {children}
    </button>
  );
}

export { CapsuleButton };
export type { CapsuleButtonProps };
