import * as React from "react";

import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui";
import styles from "./GlobalNav.module.css";

// Figma GlobalNav (Patterns 81:1596): 상단 GNB. 왼쪽 로고(BrandMark + 서비스 이름), 오른쪽 사용자 메뉴
type GlobalNavProps = Omit<
  React.ComponentProps<"header">,
  "title" | "children"
> & {
  /** 로고 옆 서비스 이름 */
  title?: string;
  /** 오른쪽 영역. Figma 기본은 `<UserProfile />` */
  actions?: React.ReactNode;
};

function GlobalNav({
  className,
  title = "AI Native Sales",
  actions,
  ...props
}: GlobalNavProps) {
  return (
    <header
      data-slot="global-nav"
      className={cn(styles.globalNav, className)}
      {...props}
    >
      <div className={styles.logo}>
        <BrandMark variant="ai" />
        <span className={styles.title}>{title}</span>
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}

export { GlobalNav };
export type { GlobalNavProps };
