import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import aiMark from "@/assets/images/ai-button-ai.svg";
import aiLabel from "@/assets/images/ai-button-ai-label.svg";
import aiLabelGradient from "@/assets/images/ai-button-ai-label-gradient.svg";
import briefLabel from "@/assets/images/ai-button-brief-label.svg";
import briefLabelGradient from "@/assets/images/ai-button-brief-label-gradient.svg";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import styles from "./AiButton.module.css";

// Figma AiButton (Primitives 98:1023): type ai(AI 비서) · brief(브리핑)
// Figma 속성 type은 HTML button의 type과 겹쳐 코드에서는 variant로 씁니다.
const aiButtonVariants = cva(styles.aiButton, {
  variants: {
    variant: {
      ai: styles.variantAi,
      brief: styles.variantBrief,
    },
  },
  defaultVariants: {
    variant: "ai",
  },
});

// 글자 "AI"·"Brief"는 Figma에서 윤곽선으로 만든 글자라 그림으로 넣습니다. (기본: 회색, 강조: 브랜드 그라데이션)
const LABELS = {
  ai: { text: "AI", src: aiLabel, gradientSrc: aiLabelGradient, width: 18 },
  brief: {
    text: "Brief",
    src: briefLabel,
    gradientSrc: briefLabelGradient,
    width: 34,
  },
} as const;

type AiButtonProps = Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof aiButtonVariants> & {
    /** 켜진 상태 (Figma state=active → selected, docs/component_token.md 7.1). aria-pressed로 표시됩니다. */
    selected?: boolean;
  };

function AiButton({
  className,
  variant = "ai",
  selected,
  type = "button",
  ...props
}: AiButtonProps) {
  const kind = variant ?? "ai";
  const label = LABELS[kind];

  return (
    <button
      data-slot="ai-button"
      data-variant={kind}
      className={cn(aiButtonVariants({ variant: kind }), className)}
      type={type}
      aria-pressed={selected}
      {...props}
    >
      {kind === "ai" ? (
        <img className={styles.mark} src={aiMark} alt="" width={20} height={20} />
      ) : (
        <Icon name="ai-filled" size="xs" aria-hidden />
      )}
      <img
        className={styles.label}
        src={label.src}
        alt={label.text}
        width={label.width}
        height={18}
      />
      <img
        className={styles.labelGradient}
        src={label.gradientSrc}
        alt={label.text}
        width={label.width}
        height={18}
      />
    </button>
  );
}

export { AiButton };
export type { AiButtonProps };
