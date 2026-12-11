import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";
import { StatusDot } from "@/components/ui";
import type { StatusDotProps } from "@/components/ui/StatusDot/StatusDot";
import styles from "./WorkItem.module.css";

type WorkItemStatus = NonNullable<StatusDotProps["status"]>;

// Figma WorkItem (Patterns 7:88): 사이드바 "진행 중인 업무" 항목.
// 1줄 제목(고객 · 목적), 2줄 StatusDot + 캡션(상태 · 날짜). state default·hover·active
type WorkItemProps = Omit<React.ComponentProps<"button">, "title"> & {
  /** 1줄 제목 (Figma title). 예: "김민지 · 갱신 상담 준비" */
  title: string;
  /** 2줄 캡션 (Figma caption). 예: "상담 브리핑 완료 · 어제" */
  caption: string;
  /** 캡션 앞 상태 점 색 (StatusDot status) */
  status?: WorkItemStatus;
  /** 상태 점의 대체 텍스트. 캡션에 상태가 글자로 있으면 비워 둡니다(장식). */
  statusLabel?: string;
  /** 현재 열린 업무 (Figma state=active) → aria-current="page" */
  selected?: boolean;
  /** 자식 요소(예: 내용 없는 링크 `<a href>`)에 WorkItem 모양과 내용을 입힘 */
  asChild?: boolean;
};

function WorkItem({
  className,
  title,
  caption,
  status = "active",
  statusLabel,
  selected = false,
  asChild = false,
  type,
  children,
  ...props
}: WorkItemProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="work-item"
      aria-current={selected ? "page" : undefined}
      className={cn(styles.workItem, className)}
      // asChild(링크 등)일 때는 type을 붙이지 않습니다.
      type={asChild ? type : (type ?? "button")}
      {...props}
    >
      <span className={styles.title}>{title}</span>
      <span className={styles.meta}>
        <StatusDot status={status} label={statusLabel} />
        <span className={styles.caption}>{caption}</span>
      </span>
      {asChild ? <Slottable>{children}</Slottable> : null}
    </Comp>
  );
}

export { WorkItem };
export type { WorkItemProps, WorkItemStatus };
