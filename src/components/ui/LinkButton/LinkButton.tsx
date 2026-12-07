import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import styles from "./LinkButton.module.css";

// Figma LinkButton (Primitives 24:1201): 글자 + 뒤 chevron-right, tone neutral·brand
const linkButtonVariants = cva(styles.linkButton, {
  variants: {
    tone: {
      neutral: styles.toneNeutral,
      brand: styles.toneBrand,
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

type LinkButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof linkButtonVariants> & {
    /** 자식 요소(예: 링크)에 LinkButton 모양을 입힘. chevron은 자식 안 글자 뒤에 붙습니다. */
    asChild?: boolean;
  };

function LinkButton({
  className,
  tone = "neutral",
  asChild = false,
  type,
  children,
  ...props
}: LinkButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="link-button"
      data-tone={tone}
      className={cn(linkButtonVariants({ tone }), className)}
      // asChild(링크 등)일 때는 type을 붙이지 않습니다.
      type={asChild ? type : (type ?? "button")}
      {...props}
    >
      <Slottable>{children}</Slottable>
      <Icon name="chevron-right" size="xs" aria-hidden />
    </Comp>
  );
}

export { LinkButton };
export type { LinkButtonProps };
