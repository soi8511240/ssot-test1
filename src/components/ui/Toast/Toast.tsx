import * as React from "react";
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";
import "sonner/dist/styles.css";

import { useTheme } from "@/providers/theme-context";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import { toastRootVariants } from "./Toast.variants";

/** Tooltip 패턴과 동일하게 루트 클래스를 cva로 노출 (확장 시 variant 추가 가능) */

type ToastProps = ToasterProps;

const Toast = React.forwardRef<HTMLElement, ToastProps>(
  ({ className, style, ...props }, ref) => {
    const { theme } = useTheme();

    const sonnerTheme: ToasterProps["theme"] =
      theme === "dark" ? "dark" : "light";

    return (
      <SonnerToaster
        ref={ref}
        data-slot="toast"
        theme={sonnerTheme}
        className={cn(toastRootVariants(), "group", className)}
        icons={{
          success: <Icon name="check-circle" size="xs" aria-hidden />,
          info: <Icon name="info-circle" size="xs" aria-hidden />,
          // 경고 아이콘은 Figma 원본이 없어 기존 error-warning(색 고정)을 씀
          warning: <Icon name="error-warning" size="xs" aria-hidden />,
          error: <Icon name="x-circle" size="xs" aria-hidden />,
          loading: (
            <Icon name="loading-01" size="xs" aria-hidden className="animate-spin" />
          ),
        }}
        style={
          {
            "--normal-bg": "var(--color-bg-canvas)",
            "--normal-text": "var(--color-text-primary)",
            "--normal-border": "var(--color-border-default)",
            "--border-radius": "var(--radius-sm)",
            // 밖에서 넘긴 style은 합칩니다 (통째로 덮어쓰지 않음)
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);

Toast.displayName = "Toast";

export { Toast };
export type { ToastProps };
