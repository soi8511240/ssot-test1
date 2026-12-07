import * as React from "react";

import { Icon } from "@/components/ui";
import { cn } from "@/lib/utils";
import styles from "./QuickPrompt.module.css";

// Figma QuickPrompt (Patterns 180:1644): 빠른 프롬프트 버튼 (AI 아이콘 + 글자). state=hover → :hover
type QuickPromptProps = React.ComponentProps<"button">;

function QuickPrompt({
  className,
  type = "button",
  children,
  ...props
}: QuickPromptProps) {
  return (
    <button
      data-slot="quick-prompt"
      type={type}
      className={cn(styles.quickPrompt, className)}
      {...props}
    >
      <Icon name="ai-filled" size="xs" aria-hidden />
      <span>{children}</span>
    </button>
  );
}

export { QuickPrompt };
export type { QuickPromptProps };
