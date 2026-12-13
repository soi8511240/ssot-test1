import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

import type { ActionVariant, Shape, Size } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import type { IconName } from "../Icon/Icon.types";
import styles from "./Button.module.css";

// 토큰: src/lib/tokens.ts 그대로 씀 (규칙: docs/component_token.md 1.0)
type ButtonVariant = ActionVariant;
type ButtonSize = Size;
type ButtonShape = Shape;

// Figma Button (Primitives 7:30): variant 4 × size 3 × 아이콘 유무
// + 아이콘만 있는 버튼(iconOnly, 이전 IconButton·RemoveButton), 알약형(shape round, 이전 CapsuleButton)
const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      solid: styles.variantSolid,
      outline: styles.variantOutline,
      soft: styles.variantSoft,
      ghost: styles.variantGhost,
    } satisfies Record<ButtonVariant, string>,
    // 높이 44 / 36 / 32 (--size-control-*), xs 20 (--size-element-md, iconOnly 전용)
    size: {
      lg: styles.sizeLg,
      md: styles.sizeMd,
      sm: styles.sizeSm,
      xs: styles.sizeXs,
    } satisfies Record<ButtonSize, string>,
    // square: 크기별 둥근 사각 / round: 알약형(--radius-full)
    shape: {
      square: "",
      round: styles.shapeRound,
    } satisfies Record<ButtonShape, string>,
  },
  defaultVariants: {
    variant: "solid",
    size: "lg",
    shape: "square",
  },
});

// iconOnly 아이콘 크기: xs 20 · sm 16 · md 24 · lg 24
const ICON_ONLY_ICON_SIZE = { xs: "sm", sm: "xs", md: "md", lg: "md" } as const;

type ButtonBaseProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  asChild?: boolean;
};

type ButtonTextProps = ButtonBaseProps & {
  /** 글자 앞 아이콘 (Figma hasIcon + icon). 있으면 좌우 여백이 줄어듭니다. */
  icon?: IconName;
  iconOnly?: false;
};

type ButtonIconOnlyProps = Omit<ButtonBaseProps, "children"> & {
  /** 버튼 안 아이콘 */
  icon: IconName;
  /** 아이콘만 있는 버튼 (높이와 같은 정사각형). 글자(children)는 받지 않습니다. */
  iconOnly: true;
  /** 화면에 글자가 없으므로 필수입니다. */
  "aria-label": string;
  children?: never;
};

type ButtonProps = ButtonTextProps | ButtonIconOnlyProps;

function Button({
  className,
  variant = "solid",
  size = "lg",
  shape = "square",
  icon,
  iconOnly = false,
  asChild = false,
  type,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const sizeKey = size ?? "lg";
  // 글자 버튼 안 아이콘: lg·md 20px, sm·xs 16px
  const iconSize = iconOnly
    ? ICON_ONLY_ICON_SIZE[sizeKey]
    : sizeKey === "sm" || sizeKey === "xs"
      ? "xs"
      : "sm";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      data-icon={icon ? true : undefined}
      data-icon-only={iconOnly ? true : undefined}
      className={cn(
        buttonVariants({ variant, size, shape }),
        iconOnly && styles.iconOnly,
        className,
      )}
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
          {iconOnly ? null : children}
        </>
      )}
    </Comp>
  );
}

export { Button };
export type { ButtonProps, ButtonShape, ButtonSize, ButtonVariant };
