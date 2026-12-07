import * as React from "react";

import { Badge, Icon } from "@/components/ui";
import { cn } from "@/lib/utils";
import styles from "./SuggestionHeader.module.css";

// Figma SuggestionHeader (Patterns 8:992): AI 브랜드 아이콘 + 질문 + "AI 제안" Badge
// Figma `state`는 default 하나뿐이라 Prop을 만들지 않습니다.
type SuggestionHeaderProps = Omit<
  React.ComponentProps<"div">,
  "title" | "children"
> & {
  /** 질문 (Figma `title`) */
  title: React.ReactNode;
  /** 배지 글자. 기본 "AI 제안" */
  badgeLabel?: React.ReactNode;
};

function SuggestionHeader({
  className,
  title,
  badgeLabel = "AI 제안",
  ...props
}: SuggestionHeaderProps) {
  return (
    <div
      data-slot="suggestion-header"
      className={cn(styles.suggestionHeader, className)}
      {...props}
    >
      <Icon name="ai-filled" size="md" aria-hidden />
      <p className={styles.title}>{title}</p>
      <Badge tone="brand">{badgeLabel}</Badge>
    </div>
  );
}

export { SuggestionHeader };
export type { SuggestionHeaderProps };
