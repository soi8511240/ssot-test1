import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./ChatMessage.module.css";

// Figma ChatMessage (Patterns 8:892): 사용자(FC) 말풍선, 오른쪽 정렬
// Figma `role`은 `user` 하나뿐이라 Prop을 만들지 않습니다. AI 응답은 AiMessage를 씁니다.
type ChatMessageProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 말풍선 글자 (Figma `text`) */
  text: React.ReactNode;
};

function ChatMessage({ className, text, ...props }: ChatMessageProps) {
  return (
    <div
      data-slot="chat-message"
      className={cn(styles.chatMessage, className)}
      {...props}
    >
      <p className={styles.bubble}>{text}</p>
    </div>
  );
}

export { ChatMessage };
export type { ChatMessageProps };
