import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import type { IconName } from "../Icon/Icon.types";
import styles from "./IconToggle.module.css";

type IconToggleProps = Omit<
  React.ComponentProps<"button">,
  "children" | "onChange" | "aria-label"
> & {
  /** 켜짐 여부 (Figma checked). 주면 제어형 */
  checked?: boolean;
  /** 처음 켜짐 여부 (비제어형) */
  defaultChecked?: boolean;
  /** 눌렀을 때 바뀔 다음 켜짐 값 */
  onCheckedChange?: (checked: boolean) => void;
  /** 가운데 아이콘 (20px). 기본 speak-ai */
  icon?: IconName;
  /** 무엇을 켜고 끄는지 (필수). 예: "음성 AI" */
  "aria-label": string;
};

/** Figma IconToggle (Primitives 2008:1700): 원형 아이콘 토글 버튼 (예: 음성 AI 켜기) */
function IconToggle({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  icon = "speak-ai",
  onClick,
  type = "button",
  ...props
}: IconToggleProps) {
  const [innerChecked, setInnerChecked] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : innerChecked;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const next = !isChecked;
    if (!isControlled) setInnerChecked(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      data-slot="icon-toggle"
      data-state={isChecked ? "on" : "off"}
      type={type}
      aria-pressed={isChecked}
      className={cn(styles.iconToggle, className)}
      onClick={handleClick}
      {...props}
    >
      <Icon name={icon} size="sm" aria-hidden />
    </button>
  );
}

export { IconToggle };
export type { IconToggleProps };
