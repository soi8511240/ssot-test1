import * as React from "react";

import {
  Collapsible,
  CollapsibleContent,
  Icon,
  IconButton,
} from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import { cn } from "@/lib/utils";
import styles from "./EvidenceCard.module.css";

// Figma EvidenceCard (Patterns 20:930): AI 판단 근거 카드 (아이콘 + 근거 문장 + 펼치기 IconButton)
// 접고 펴기는 공통 Collapsible로 처리합니다. 펼쳐지는 내용은 children입니다.
type EvidenceCardProps = Omit<
  React.ComponentProps<"div">,
  "children" | "defaultValue" | "dir"
> & {
  /** 앞 아이콘 (20px). 기본 plump-graph-bar-increase */
  icon?: IconName;
  /** 근거 문장 (Figma `text`) */
  text: React.ReactNode;
  /** 펼쳤을 때 보일 자세한 근거. 없으면 펼치기 버튼을 그리지 않습니다. */
  children?: React.ReactNode;
  /** 펼침 상태 (제어형) */
  open?: boolean;
  /** 처음 펼침 상태 (비제어형) */
  defaultOpen?: boolean;
  /** 펼침 상태가 바뀔 때 */
  onOpenChange?: (open: boolean) => void;
  /** 접혀 있을 때 펼치기 버튼 aria-label */
  expandLabel?: string;
  /** 펼쳐져 있을 때 접기 버튼 aria-label */
  collapseLabel?: string;
};

function EvidenceCard({
  className,
  icon = "plump-graph-bar-increase",
  text,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  expandLabel = "근거 자세히 보기",
  collapseLabel = "근거 접기",
  ...props
}: EvidenceCardProps) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : innerOpen;
  const contentId = React.useId();
  const hasDetail = children !== undefined && children !== null;

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setInnerOpen(next);
    onOpenChange?.(next);
  };

  return (
    <Collapsible
      open={open}
      onOpenChange={handleOpenChange}
      data-pattern="evidence-card"
      className={cn(styles.evidenceCard, className)}
      {...props}
    >
      <div className={styles.header}>
        <Icon name={icon} size="sm" aria-hidden />
        <p className={styles.text}>{text}</p>
        {hasDetail ? (
          // CollapsibleTrigger는 줄 전체 모양이라, Figma처럼 IconButton으로 열고 닫습니다.
          <IconButton
            icon={open ? "minimize" : "maximize"}
            aria-label={open ? collapseLabel : expandLabel}
            aria-expanded={open}
            aria-controls={contentId}
            onClick={() => handleOpenChange(!open)}
          />
        ) : null}
      </div>
      {hasDetail ? (
        <CollapsibleContent id={contentId}>{children}</CollapsibleContent>
      ) : null}
    </Collapsible>
  );
}

export { EvidenceCard };
export type { EvidenceCardProps };
