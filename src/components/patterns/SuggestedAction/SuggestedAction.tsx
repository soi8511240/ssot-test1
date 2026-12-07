import * as React from "react";

import { Icon } from "@/components/ui";
import { cn } from "@/lib/utils";
import styles from "./SuggestedAction.module.css";

// Figma SuggestedAction (Patterns 145:11195): AI 추천 다음 행동 버튼 (글자 + ↵). state=hover → :hover
type SuggestedActionProps = React.ComponentProps<"button">;

function SuggestedAction({
  className,
  type = "button",
  children,
  ...props
}: SuggestedActionProps) {
  return (
    <button
      data-slot="suggested-action"
      type={type}
      className={cn(styles.suggestedAction, className)}
      {...props}
    >
      <span>{children}</span>
      <Icon name="enter" size="xs" aria-hidden />
    </button>
  );
}

export { SuggestedAction };
export type { SuggestedActionProps };
