import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import styles from "./AiMessage.module.css";

// Figma AiMessage (Primitives 19:480): variant 5종 (글자 스타일)
const aiMessageVariants = cva(styles.aiMessage, {
  variants: {
    variant: {
      "title-lg": styles.variantTitleLg,
      "title-md": styles.variantTitleMd,
      "title-sm": styles.variantTitleSm,
      body: styles.variantBody,
      caption: styles.variantCaption,
    },
  },
  defaultVariants: {
    variant: "title-lg",
  },
});

type AiMessageTag = "p" | "h2" | "h3" | "h4" | "div" | "span";

// Figma `title`·`text`(글자)는 HTML `title` 속성과 겹치지 않도록 children으로 받습니다.
type AiMessageProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof aiMessageVariants> & {
    /** 렌더링할 태그. 제목이면 문서 구조에 맞는 h2~h4를 줍니다. 기본 p */
    as?: AiMessageTag;
    /** 렌더링한 요소의 ref (포커스 이동·스크롤 등) */
    ref?: React.Ref<HTMLElement>;
  };

function AiMessage({
  className,
  variant = "title-lg",
  as: Tag = "p",
  children,
  ref,
  ...props
}: AiMessageProps) {
  return (
    <Tag
      // as 태그가 여러 개라 TS가 ref 요소 타입을 하나로 좁히지 못해 맞춰 줍니다 (실제 요소는 Tag)
      ref={ref as React.Ref<HTMLDivElement>}
      data-slot="ai-message"
      data-variant={variant}
      className={cn(aiMessageVariants({ variant }), className)}
      {...props}
    >
      {variant === "title-sm" ? (
        <>
          <Icon name="plump-arrow-roadmap" size="xs" aria-hidden />
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </Tag>
  );
}

export { AiMessage };
export type { AiMessageProps };
