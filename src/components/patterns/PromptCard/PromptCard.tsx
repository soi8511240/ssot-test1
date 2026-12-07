import * as React from "react";

import { Icon } from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";
import { cn } from "@/lib/utils";
import styles from "./PromptCard.module.css";

// Figma PromptCard (Patterns 177:1487): 추천 프롬프트 카드 (아이콘·태그 / 프롬프트 / 이유). 누르는 카드
type PromptCardProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** 태그 앞 아이콘 (20px, icon/brand). 기본 calendar */
  icon?: IconName;
  /** 분류 태그 (Figma `tag`) */
  tag: React.ReactNode;
  /** 실행할 프롬프트 문구 (Figma `prompt`) */
  prompt: React.ReactNode;
  /** 추천 이유 (Figma `reason`) */
  reason?: React.ReactNode;
};

function PromptCard({
  className,
  icon = "calendar",
  tag,
  prompt,
  reason,
  type = "button",
  ...props
}: PromptCardProps) {
  return (
    <button
      data-slot="prompt-card"
      type={type}
      className={cn(styles.promptCard, className)}
      {...props}
    >
      <span className={styles.tag}>
        <Icon name={icon} size="sm" className="text-icon-brand" aria-hidden />
        <span>{tag}</span>
      </span>
      <span className={styles.prompt}>{prompt}</span>
      {reason ? <span className={styles.reason}>{reason}</span> : null}
    </button>
  );
}

export { PromptCard };
export type { PromptCardProps };
