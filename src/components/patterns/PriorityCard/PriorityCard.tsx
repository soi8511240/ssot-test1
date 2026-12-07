import * as React from "react";

import { CountBadge, LinkButton } from "@/components/ui";
import { cn } from "@/lib/utils";
import styles from "./PriorityCard.module.css";

// Figma PriorityCard (Patterns 23:1060): 순번 CountBadge + 할 일 + 바로가기 LinkButton
type PriorityCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 순번 (CountBadge `count`) */
  order: number | string;
  /** 할 일 (Figma `text`) */
  text: React.ReactNode;
  /** 바로가기 글자 (LinkButton). 없으면 그리지 않습니다. */
  linkLabel?: React.ReactNode;
  /** 주면 LinkButton이 `<a href>`로 그려집니다 (페이지 이동). */
  linkHref?: string;
  /** 바로가기를 눌렀을 때 */
  onLinkClick?: () => void;
};

function PriorityCard({
  className,
  order,
  text,
  linkLabel,
  linkHref,
  onLinkClick,
  ...props
}: PriorityCardProps) {
  return (
    <div
      data-slot="priority-card"
      className={cn(styles.priorityCard, className)}
      {...props}
    >
      <CountBadge count={order} />
      <p className={styles.text}>{text}</p>
      {linkLabel ? (
        linkHref ? (
          <LinkButton asChild onClick={onLinkClick}>
            <a href={linkHref}>{linkLabel}</a>
          </LinkButton>
        ) : (
          <LinkButton onClick={onLinkClick}>{linkLabel}</LinkButton>
        )
      ) : null}
    </div>
  );
}

export { PriorityCard };
export type { PriorityCardProps };
