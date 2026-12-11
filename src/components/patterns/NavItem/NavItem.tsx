import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import styles from "./NavItem.module.css";

// Figma NavItem (Patterns 7:70): 사이드바 1차 메뉴. 아이콘 22 + 글자, state default·hover·active
type NavItemProps = React.ComponentProps<"button"> & {
  /** 글자 앞 아이콘 (22px). 예: "comment" */
  icon: IconName;
  /** 현재 화면의 메뉴 (Figma state=active) → aria-current="page" */
  selected?: boolean;
  /** 자식 요소(예: 링크)에 NavItem 모양을 입힘. 아이콘은 자식 안 글자 앞에 붙습니다. */
  asChild?: boolean;
};

function NavItem({
  className,
  icon,
  selected = false,
  asChild = false,
  type,
  children,
  ...props
}: NavItemProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="nav-item"
      aria-current={selected ? "page" : undefined}
      className={cn(styles.navItem, className)}
      // asChild(링크 등)일 때는 type을 붙이지 않습니다.
      type={asChild ? type : (type ?? "button")}
      {...props}
    >
      <Icon name={icon} size={22} aria-hidden />
      <Slottable>{children}</Slottable>
    </Comp>
  );
}

export { NavItem };
export type { NavItemProps };
