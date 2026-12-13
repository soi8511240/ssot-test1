import { cn } from "@/lib/utils";
import * as React from "react";
import styles from "./Icon.module.css";
import { icons, type IconName, sizeMap, type SizeToken } from "./Icon.types";
interface IconProps
  extends Omit<React.SVGProps<SVGSVGElement>, "size" | "name"> {
  name: IconName;
  size?: SizeToken | number;
  className?: string;
}
const Icon = ({ name, size = "md", className, ...props }: IconProps) => {
  const SvgComponent = icons[name];

  if (!SvgComponent) {
    console.warn(`Icon "${name}" not found in /src/assets/icons`);
    return null;
  }
  const iconSize = typeof size === "string" ? sizeMap[size as SizeToken] : size;
  return (
    <SvgComponent
      width={iconSize}
      height={iconSize}
      // 기본 색은 Figma icon/default. 색을 바꿀 때는 className에 text-icon-* 토큰 클래스를 줌
      className={cn(styles.svgIcon, "text-icon-default", className)}
      {...props}
    />
  );
};

export { Icon };
export type { IconProps };
