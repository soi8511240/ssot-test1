import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon/Icon";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import styles from "./EmptyState.module.css";

type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** 안내 문구 (예: "조회된 고객이 없습니다.") */
  title: React.ReactNode;
  /** 보조 문구 (예: "검색 조건을 바꿔 다시 조회해 주세요.") */
  description?: React.ReactNode;
  /** 위쪽 아이콘. 기본값 `search`, `null`이면 아이콘을 표시하지 않습니다. */
  icon?: IconName | null;
};

/** 조회 결과가 없을 때 목록 자리에 표시하는 안내 영역 */
function EmptyState({
  className,
  title,
  description,
  icon = "search",
  children,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(styles.emptyState, className)}
      {...props}
    >
      {icon && (
        <Icon name={icon} size="lg" className={styles.icon} aria-hidden />
      )}
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.desc}>{description}</p>}
      {children && <div className={styles.action}>{children}</div>}
    </div>
  );
}

export { EmptyState };
export type { EmptyStateProps };
