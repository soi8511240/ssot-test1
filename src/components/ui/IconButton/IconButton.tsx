import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import type { IconName } from "../Icon/Icon.types";
import styles from "./IconButton.module.css";

// Figma IconButton (Primitives 7:42): variant ghost·solid × size sm·md
const iconButtonVariants = cva(styles.iconButton, {
  variants: {
    variant: {
      ghost: styles.variantGhost,
      solid: styles.variantSolid,
    },
    // 32(아이콘 16) / 36(아이콘 24)
    size: {
      sm: styles.sizeSm,
      md: styles.sizeMd,
    },
  },
  defaultVariants: {
    variant: "ghost",
    size: "sm",
  },
});

type IconButtonProps = Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof iconButtonVariants> & {
    /** 버튼 안 아이콘 이름 */
    icon: IconName;
    /** 아이콘만 있어 화면에 글자가 없으므로 필수입니다. */
    "aria-label": string;
  };

function IconButton({
  className,
  variant = "ghost",
  size = "sm",
  icon,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      data-slot="icon-button"
      data-variant={variant}
      data-size={size}
      className={cn(iconButtonVariants({ variant, size }), className)}
      type={type}
      {...props}
    >
      <Icon name={icon} size={size === "md" ? "md" : "xs"} aria-hidden />
    </button>
  );
}

export { IconButton };
export type { IconButtonProps };
