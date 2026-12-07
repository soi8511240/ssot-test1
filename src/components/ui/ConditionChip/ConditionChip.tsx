import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { StatusDot } from "../StatusDot/StatusDot";
import styles from "./ConditionChip.module.css";

// Figma ConditionChip (Primitives 43:2196): status default · attention
const conditionChipVariants = cva(styles.conditionChip, {
  variants: {
    status: {
      default: "",
      attention: styles.statusAttention,
    },
  },
  defaultVariants: {
    status: "default",
  },
});

type ConditionChipProps = Omit<React.ComponentProps<"span">, "children"> &
  VariantProps<typeof conditionChipVariants> & {
    /** 조건 이름 (Figma `label`, 예: "상품") */
    label: React.ReactNode;
    /** 조건 값 (Figma `value`, 예: "종신보험") */
    value: React.ReactNode;
    /** status="attention"일 때 점에 붙는 대체 텍스트 (화면낭독기용) */
    attentionLabel?: string;
  };

function ConditionChip({
  className,
  status = "default",
  label,
  value,
  attentionLabel = "확인 필요",
  ...props
}: ConditionChipProps) {
  const isAttention = status === "attention";

  return (
    <span
      data-slot="condition-chip"
      data-status={status}
      className={cn(conditionChipVariants({ status }), className)}
      {...props}
    >
      {isAttention && (
        <StatusDot
          status="warning"
          label={attentionLabel}
          className={styles.dot}
        />
      )}
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </span>
  );
}

export { ConditionChip };
export type { ConditionChipProps };
