import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./StatusDot.module.css";

// Figma StatusDot (Primitives 8:554): status 3종, 8px
const statusDotVariants = cva(styles.statusDot, {
  variants: {
    status: {
      active: styles.statusActive,
      warning: styles.statusWarning,
      success: styles.statusSuccess,
    },
  },
  defaultVariants: {
    status: "active",
  },
});

type StatusDotProps = Omit<React.ComponentProps<"span">, "children"> &
  VariantProps<typeof statusDotVariants> & {
    /**
     * 상태를 글자로 알려 주는 대체 텍스트 (예: "진행 중").
     * 화면에는 보이지 않고 화면낭독기만 읽습니다. 없으면 점은 장식으로 처리됩니다(aria-hidden).
     */
    label?: string;
  };

function StatusDot({
  className,
  status = "active",
  label,
  ...props
}: StatusDotProps) {
  return (
    <span
      data-slot="status-dot"
      data-status={status}
      aria-hidden={label ? undefined : true}
      className={cn(statusDotVariants({ status }), className)}
      {...props}
    >
      {label ? <span className={styles.srOnly}>{label}</span> : null}
    </span>
  );
}

export { StatusDot };
export type { StatusDotProps };
