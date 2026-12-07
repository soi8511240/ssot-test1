import * as React from "react";

import { Icon } from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import { cn } from "@/lib/utils";
import styles from "./InteractiveCard.module.css";

// Figma InteractiveCard (Patterns 82:2121): 선택형 결과 카드 (아이콘 + 레이블·글자 + 동작 글자)
// Figma state=active(선택됨) → selected Prop + aria-pressed. (docs/component_token.md 7.1)
type InteractiveCardProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** 앞 아이콘 (44px). 기본 plump-multiple-file */
  icon?: IconName;
  /** 위 작은 글자 (Figma `label`, 예: "설계안 A") */
  label: React.ReactNode;
  /** 아래 본문 글자 (Figma `text`, 예: "보장 강화형 · 182,000원") */
  text: React.ReactNode;
  /** 선택됨 (Figma state=active) */
  selected?: boolean;
  /** 선택 전 오른쪽 동작 글자. 기본 "캔버스 보기" */
  actionLabel?: React.ReactNode;
  /** 선택 후 오른쪽 동작 글자. 기본 "선택됨" */
  selectedLabel?: React.ReactNode;
};

function InteractiveCard({
  className,
  icon = "plump-multiple-file",
  label,
  text,
  selected = false,
  actionLabel = "캔버스 보기",
  selectedLabel = "선택됨",
  type = "button",
  ...props
}: InteractiveCardProps) {
  return (
    <button
      data-slot="interactive-card"
      data-selected={selected ? true : undefined}
      type={type}
      aria-pressed={selected}
      className={cn(styles.interactiveCard, className)}
      {...props}
    >
      <Icon name={icon} size="lg" aria-hidden />
      <span className={styles.wrap}>
        <span className={styles.label}>{label}</span>
        <span className={styles.text}>{text}</span>
      </span>
      {/* 카드 전체가 버튼이라 안쪽에 Button을 겹쳐 둘 수 없어 글자로 표시합니다. */}
      <span className={styles.action} aria-hidden>
        {selected ? selectedLabel : actionLabel}
      </span>
    </button>
  );
}

export { InteractiveCard };
export type { InteractiveCardProps };
