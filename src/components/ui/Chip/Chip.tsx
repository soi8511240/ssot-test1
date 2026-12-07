import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./Chip.module.css";

type ChipProps = Omit<React.ComponentProps<"button">, "onChange"> & {
  /** 선택 여부 (Figma selected). 주면 제어형 */
  selected?: boolean;
  /** 처음 선택 여부 (비제어형) */
  defaultSelected?: boolean;
  /** 눌렀을 때 바뀔 다음 선택 값 */
  onSelectedChange?: (selected: boolean) => void;
};

/** Figma Chip (Primitives 127:8126): 눌러서 켜고 끄는 32px 선택 칩 (필터 등) */
function Chip({
  className,
  selected,
  defaultSelected = false,
  onSelectedChange,
  onClick,
  type = "button",
  ...props
}: ChipProps) {
  const [innerSelected, setInnerSelected] = React.useState(defaultSelected);
  const isControlled = selected !== undefined;
  const isSelected = isControlled ? selected : innerSelected;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const next = !isSelected;
    if (!isControlled) setInnerSelected(next);
    onSelectedChange?.(next);
  };

  return (
    <button
      data-slot="chip"
      data-selected={isSelected}
      type={type}
      aria-pressed={isSelected}
      className={cn(styles.chip, className)}
      onClick={handleClick}
      {...props}
    />
  );
}

export { Chip };
export type { ChipProps };
