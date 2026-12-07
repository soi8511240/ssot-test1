import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import styles from "./MenuButton.module.css";

// Figma MenuButton (Primitives 81:1663): 알약형 메뉴 열기 버튼, 글자 + 뒤 chevron-down 16
// 펼쳐지는 메뉴는 이 컴포넌트에 포함하지 않습니다. aria-haspopup·aria-expanded는 사용하는 쪽에서 넘깁니다.
type MenuButtonProps = React.ComponentProps<"button">;

function MenuButton({
  className,
  type = "button",
  children,
  ...props
}: MenuButtonProps) {
  return (
    <button
      data-slot="menu-button"
      className={cn(styles.menuButton, className)}
      type={type}
      {...props}
    >
      {children}
      <Icon name="chevron-down" size="xs" aria-hidden />
    </button>
  );
}

export { MenuButton };
export type { MenuButtonProps };
