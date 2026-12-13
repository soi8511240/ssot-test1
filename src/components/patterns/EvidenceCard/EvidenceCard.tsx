import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  Button,
  Icon,
} from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import { cn } from "@/lib/utils";
import styles from "./EvidenceCard.module.css";

// Figma EvidenceCard (Patterns 20:930): AI 판단 근거 카드 (아이콘 + 근거 문장 + 펼치기 아이콘 버튼)
// 접고 펴기는 공통 Accordion(항목 1개)으로 처리합니다. 펼쳐지는 내용은 children입니다.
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

const ITEM_VALUE = "evidence";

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
    <Accordion
      type="single"
      collapsible
      value={open ? ITEM_VALUE : ""}
      onValueChange={(value) => handleOpenChange(value === ITEM_VALUE)}
      data-pattern="evidence-card"
      className={cn(styles.evidenceCard, className)}
      {...props}
    >
      <AccordionItem value={ITEM_VALUE}>
        <div className={styles.header}>
          <Icon name={icon} size="sm" aria-hidden />
          <p className={styles.text}>{text}</p>
          {hasDetail ? (
            // AccordionTrigger는 줄 전체 모양이라, Figma처럼 아이콘 버튼으로 열고 닫습니다.
            <Button
              iconOnly
              icon={open ? "minimize" : "maximize"}
              variant="ghost"
              size="sm"
              shape="round"
              aria-label={open ? collapseLabel : expandLabel}
              aria-expanded={open}
              aria-controls={contentId}
              onClick={() => handleOpenChange(!open)}
            />
          ) : null}
        </div>
        {hasDetail ? (
          <AccordionContent id={contentId}>{children}</AccordionContent>
        ) : null}
      </AccordionItem>
    </Accordion>
  );
}

export { EvidenceCard };
export type { EvidenceCardProps };
