import * as React from "react";

import { Button, Card, Icon } from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import { cn } from "@/lib/utils";
import styles from "./WorkCard.module.css";

// Figma WorkCard (Patterns 19:467): 아이콘 + 제목·캡션 + [이어서 진행] Button. 바깥 상자는 공통 Card
type WorkCardProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  /** 앞 아이콘 (44px). 기본 plump-multiple-file */
  icon?: IconName;
  /** 고객 · 업무명 (Figma `title`) */
  title: React.ReactNode;
  /** 상태 · 날짜 (Figma `caption`) */
  caption?: React.ReactNode;
  /** 버튼 글자. 기본 "이어서 진행" */
  actionLabel?: string;
  /** 버튼 접근성 이름. 카드마다 같은 버튼 글자가 반복되므로 어느 업무인지 적습니다. (예: "정다영 종신보험 가입설계 이어서 진행") */
  actionAriaLabel?: string;
  /** 버튼을 눌렀을 때 */
  onAction?: () => void;
};

function WorkCard({
  className,
  icon = "plump-multiple-file",
  title,
  caption,
  actionLabel = "이어서 진행",
  actionAriaLabel,
  onAction,
  ...props
}: WorkCardProps) {
  return (
    <Card
      data-pattern="work-card"
      className={cn(styles.workCard, className)}
      {...props}
    >
      <Icon name={icon} size="lg" aria-hidden />
      <div className={styles.wrap}>
        <p className={styles.title}>{title}</p>
        {caption ? <p className={styles.caption}>{caption}</p> : null}
      </div>
      <Button size="md" aria-label={actionAriaLabel} onClick={onAction}>
        {actionLabel}
      </Button>
    </Card>
  );
}

export { WorkCard };
export type { WorkCardProps };
