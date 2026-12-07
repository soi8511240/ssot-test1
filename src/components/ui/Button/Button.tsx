import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import type { IconName } from "../Icon/Icon.types";
import styles from "./Button.module.css";

// Figma Button (Primitives 7:30): variant 4 × size 3 × 아이콘 유무
const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      solid: styles.variantSolid,
      outline: styles.variantOutline,
      soft: styles.variantSoft,
      ghost: styles.variantGhost,
    },
    // 높이 44 / 36 / 32 (--size-control-*)
    size: {
      lg: styles.sizeLg,
      md: styles.sizeMd,
      sm: styles.sizeSm,
    },
  },
  defaultVariants: {
    variant: "solid",
    size: "lg",
  },
});

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** 글자 앞 아이콘 (Figma hasIcon + icon). 있으면 좌우 여백이 줄어듭니다. */
    icon?: IconName;
    asChild?: boolean;
  };

function Button({
  className,
  variant = "solid",
  size = "lg",
  icon,
  asChild = false,
  type,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  // 버튼 안 아이콘: lg·md 20px, sm 16px
  const iconSize = size === "sm" ? "xs" : "sm";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-icon={icon ? true : undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      // 기본값 "button": 폼 안에서 실수로 제출되지 않도록. 제출 버튼은 type="submit"을 명시합니다.
      // asChild(링크 등)일 때는 type을 붙이지 않습니다.
      type={asChild ? type : (type ?? "button")}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon && <Icon name={icon} size={iconSize} aria-hidden />}
          {children}
        </>
      )}
    </Comp>
  );
}

export { Button };
export type { ButtonProps };
