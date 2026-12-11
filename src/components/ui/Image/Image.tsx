import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./Image.module.css";

// a2ui 전용 (기본 카탈로그 Image 매핑, docs/a2ui.md). a2ui variant → size, fit은 CSS object-fit
// size 수치는 디자인이 오기 전 임시값 (docs/pending.md P21)
const imageVariants = cva(styles.image, {
  variants: {
    size: {
      icon: styles.sizeIcon,
      avatar: styles.sizeAvatar,
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
      header: styles.sizeHeader,
    },
    fit: {
      contain: styles.fitContain,
      cover: styles.fitCover,
      fill: styles.fitFill,
      none: styles.fitNone,
      "scale-down": styles.fitScaleDown,
    },
  },
  defaultVariants: {
    size: "md",
    fit: "cover",
  },
});

type ImageProps = Omit<React.ComponentProps<"img">, "alt" | "width" | "height"> &
  VariantProps<typeof imageVariants> & {
    /** 필수. 정보 전달 이미지는 내용을, 장식 이미지는 빈 문자열("")을 줍니다. */
    alt: string;
  };

function Image({ className, size, fit, alt, ...props }: ImageProps) {
  return (
    <img
      data-slot="image"
      data-size={size ?? "md"}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn(imageVariants({ size, fit }), className)}
      {...props}
    />
  );
}

export { Image };
export type { ImageProps };
