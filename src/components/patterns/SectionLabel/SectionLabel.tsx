import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./SectionLabel.module.css";

// Figma SectionLabel (Patterns 8:543): 사이드바 그룹 제목. 누를 수 없는 표시 전용
type SectionLabelProps = Omit<React.ComponentProps<"p">, "children"> & {
  /** 그룹 제목 글자 (Figma label). 예: "진행 중인 업무" */
  label: string;
};

function SectionLabel({ className, label, ...props }: SectionLabelProps) {
  return (
    <p
      data-slot="section-label"
      className={cn(styles.sectionLabel, className)}
      {...props}
    >
      {label}
    </p>
  );
}

export { SectionLabel };
export type { SectionLabelProps };
