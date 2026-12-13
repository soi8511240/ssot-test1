import * as React from "react";

import { cn } from "@/lib/utils";
import { Button, Icon } from "@/components/ui";
import styles from "./WorkspaceTab.module.css";

type WorkspaceTabVariant = "tab" | "add";

// Figma WorkspaceTab (Patterns 100:1112): 워크스페이스 문서 탭.
// Figma `type`(tab · add)은 HTML button type과 겹치지 않도록 코드에서 `variant`로 씁니다.
// state: tab은 default·hover·active, add는 default·hover
type WorkspaceTabProps = React.ComponentProps<"button"> & {
  /** tab: 문서 아이콘 + 글자 + 닫기 / add: + 버튼 (aria-label 기본 "새 탭 추가") */
  variant?: WorkspaceTabVariant;
  /** 선택된 탭 (Figma state=active) → aria-selected. tab에만 씁니다. */
  selected?: boolean;
  /** 닫기(Button iconOnly xs)를 눌렀을 때. 없으면 닫기 버튼을 그리지 않습니다. tab에만 씁니다. */
  onRemove?: React.MouseEventHandler<HTMLButtonElement>;
  /** 닫기 버튼의 aria-label. 예: "홍길동 설계 A 탭 닫기" */
  removeLabel?: string;
};

function WorkspaceTab({
  className,
  variant = "tab",
  selected = false,
  onRemove,
  removeLabel = "탭 닫기",
  type = "button",
  children,
  ...props
}: WorkspaceTabProps) {
  if (variant === "add") {
    return (
      <button
        data-slot="workspace-tab"
        data-variant="add"
        className={cn(styles.add, className)}
        type={type}
        aria-label="새 탭 추가"
        {...props}
      >
        <Icon name="add" size="sm" aria-hidden />
      </button>
    );
  }

  // 탭 안에 닫기 버튼이 있어 버튼을 겹치지 않도록, 바깥 div가 모양을 맡고 탭 버튼과 닫기 버튼을 나란히 둡니다.
  return (
    <div
      data-slot="workspace-tab"
      data-variant="tab"
      data-selected={selected ? true : undefined}
      className={cn(styles.tab, className)}
    >
      <button
        role="tab"
        aria-selected={selected}
        className={styles.tabButton}
        type={type}
        {...props}
      >
        <Icon name="document" size="sm" aria-hidden />
        <span className={styles.label}>{children}</span>
      </button>
      {onRemove ? (
        <Button
          iconOnly
          icon="cross-circle"
          variant="ghost"
          size="xs"
          shape="round"
          aria-label={removeLabel}
          onClick={onRemove}
        />
      ) : null}
    </div>
  );
}

// 탭 묶음: role="tablist". variant="tab"인 WorkspaceTab은 반드시 이 안에 둡니다. (add 버튼은 바깥 옆에)
type WorkspaceTabListProps = React.ComponentProps<"div">;

function WorkspaceTabList({ className, ...props }: WorkspaceTabListProps) {
  return (
    <div
      data-slot="workspace-tab-list"
      role="tablist"
      className={cn(styles.tabList, className)}
      {...props}
    />
  );
}

export { WorkspaceTab, WorkspaceTabList };
export type { WorkspaceTabProps, WorkspaceTabListProps, WorkspaceTabVariant };
