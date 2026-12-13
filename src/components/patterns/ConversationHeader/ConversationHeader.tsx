import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge, Switch } from "@/components/ui";
import type { SwitchProps } from "@/components/ui/Switch/Switch";
import styles from "./ConversationHeader.module.css";

// Figma ConversationHeader (Patterns 82:1822): 대화 화면 상단 헤더 (높이 68).
// 왼쪽: 앞 버튼(사이드바 열기 Button iconOnly) + 제목 + 유형 Badge / 오른쪽: 액션(IconToggle · Button(outline md round) · HeaderSwitch)
type ConversationHeaderProps = Omit<
  React.ComponentProps<"header">,
  "title" | "children"
> & {
  /** 대화 제목 (Figma title) */
  title: string;
  /** 제목 옆 유형 배지 글자 (Badge tone="brand" shape="square"). 예: "AI 비서" */
  badge?: string;
  /** 제목 앞 요소. Figma 기본은 `<Button iconOnly icon="sidebar-left" variant="ghost" size="md" shape="round" />` */
  leading?: React.ReactNode;
  /** 오른쪽 액션 영역. Figma 기본은 IconToggle + Button(outline md round) + HeaderSwitch */
  actions?: React.ReactNode;
};

function ConversationHeader({
  className,
  title,
  badge,
  leading,
  actions,
  ...props
}: ConversationHeaderProps) {
  return (
    <header
      data-slot="conversation-header"
      className={cn(styles.header, className)}
      {...props}
    >
      <div className={styles.wrap}>
        {leading}
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>{title}</h2>
          {badge ? (
            <Badge tone="brand" shape="square">
              {badge}
            </Badge>
          ) : null}
        </div>
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}

// 헤더 액션용 글자 + Switch (Figma ConversationHeader 안 "Swich" 묶음: 높이 36, 좌우 8, 간격 8)
type HeaderSwitchProps = SwitchProps & {
  /** 스위치 앞 글자. <label>로 스위치와 연결됩니다. 예: "업무맥락" */
  label: string;
};

function HeaderSwitch({ className, label, id, ...props }: HeaderSwitchProps) {
  const autoId = React.useId();
  const switchId = id ?? autoId;

  return (
    <div
      data-slot="header-switch"
      className={cn(styles.headerSwitch, className)}
    >
      <label htmlFor={switchId} className={styles.switchLabel}>
        {label}
      </label>
      <Switch id={switchId} {...props} />
    </div>
  );
}

export { ConversationHeader, HeaderSwitch };
export type { ConversationHeaderProps, HeaderSwitchProps };
