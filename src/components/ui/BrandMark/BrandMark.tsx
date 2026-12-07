import * as React from "react";

import { cn } from "@/lib/utils";
import brandMarkAi from "@/assets/images/brand-mark-ai.svg";
import brandMarkWork from "@/assets/images/brand-mark-work.svg";
import styles from "./BrandMark.module.css";

type BrandMarkVariant = "ai" | "work";

const SRC_BY_VARIANT: Record<BrandMarkVariant, string> = {
  ai: brandMarkAi,
  work: brandMarkWork,
};

// Figma BrandMark (Primitives 169:11674): Figma `type`(ai · work) → 코드 `variant`
type BrandMarkProps = Omit<
  React.ComponentProps<"img">,
  "src" | "children" | "width" | "height"
> & {
  /** ai: Brand 그라데이션 육각형 + AI 아이콘 / work: 회색 원 + W */
  variant?: BrandMarkVariant;
  /** 대체 텍스트. 기본은 장식(빈 값). 마크만 단독으로 의미를 가지면 넣습니다 (예: "AI") */
  alt?: string;
};

function BrandMark({
  className,
  variant = "ai",
  alt = "",
  ...props
}: BrandMarkProps) {
  return (
    <img
      data-slot="brand-mark"
      data-variant={variant}
      src={SRC_BY_VARIANT[variant]}
      alt={alt}
      width={36}
      height={36}
      className={cn(styles.brandMark, className)}
      {...props}
    />
  );
}

export { BrandMark };
export type { BrandMarkProps };
