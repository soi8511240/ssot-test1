import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./List.module.css";

// a2ui 전용 (기본 카탈로그 List 매핑, docs/a2ui.md). 아무 컴포넌트나 담는 반복 항목 틀.
// 마커가 붙는 글 목록은 TextList를 씁니다.
const listVariants = cva(styles.list, {
  variants: {
    direction: {
      vertical: styles.directionVertical,
      horizontal: styles.directionHorizontal,
    },
    align: {
      start: styles.alignStart,
      center: styles.alignCenter,
      end: styles.alignEnd,
      stretch: styles.alignStretch,
    },
  },
  defaultVariants: {
    direction: "vertical",
    align: "stretch",
  },
});

type ListProps = React.ComponentProps<"ul"> & VariantProps<typeof listVariants>;

/** 자식 하나하나를 <li>로 감싸 화면낭독기가 항목 수를 읽게 합니다. */
function List({ className, direction, align, children, ...props }: ListProps) {
  return (
    <ul
      data-slot="list"
      data-direction={direction ?? "vertical"}
      // Safari는 list-style: none인 <ul>을 목록으로 읽지 않아 role을 다시 줍니다.
      role="list"
      className={cn(listVariants({ direction, align }), className)}
      {...props}
    >
      {React.Children.map(children, (child) =>
        child === null || child === undefined || child === false ? null : (
          <li className={styles.item}>{child}</li>
        ),
      )}
    </ul>
  );
}

export { List };
export type { ListProps };
