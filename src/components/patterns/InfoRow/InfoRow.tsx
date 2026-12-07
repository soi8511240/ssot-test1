import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./InfoRow.module.css";

// Figma InfoRow (Patterns 8:981): 키-값 정보 행 (키 폭 84 고정)
// `<dt>`·`<dd>`로 그리므로 여러 행을 `<dl>`로 감쌉니다. Figma `state`는 default 하나뿐이라 Prop 없음.
type InfoRowProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 키 (Figma `label`) */
  label: React.ReactNode;
  /** 값 (Figma `value`) */
  value: React.ReactNode;
};

function InfoRow({ className, label, value, ...props }: InfoRowProps) {
  return (
    <div
      data-slot="info-row"
      className={cn(styles.infoRow, className)}
      {...props}
    >
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  );
}

export { InfoRow };
export type { InfoRowProps };
