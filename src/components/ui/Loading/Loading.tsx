import * as React from "react";

import type { Size } from "@/lib/tokens";
import { cn } from "@/lib/utils";

import styles from "./Loading.module.css";

// 토큰: 공통 size에서 고름 (규칙: docs/component_token.md 1.0)
type SpinnerSize = Extract<Size, "sm" | "md" | "lg">;

type LoadingIndicatorProps = Omit<React.ComponentProps<"div">, "children"> & {
  label?: string;
  size?: SpinnerSize;
};

function LoadingIndicator({
  label = "로딩 중",
  size = "md",
  className,
  ...props
}: LoadingIndicatorProps) {
  return (
    <div
      data-slot="loading-indicator"
      className={cn(styles.indicator, className)}
      {...props}
    >
      <span className={cn(styles.spinner, styles[`spinner-${size}`])} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}

type LoadingProps = React.ComponentProps<"div"> & {
  loading?: boolean;
  fullscreen?: boolean;
  label?: string;
  size?: SpinnerSize;
  overlayClassName?: string;
};

function Loading({
  loading = false,
  fullscreen = true,
  label,
  size = "md",
  className,
  overlayClassName,
  children,
  ...props
}: LoadingProps) {
  if (fullscreen) {
    if (!loading) return null;

    return (
      <div
        data-slot="loading-screen"
        role="status"
        aria-live="polite"
        aria-busy="true"
        className={cn(styles.screenOverlay, className)}
        {...props}
      >
        <LoadingIndicator label={label} size={size} />
      </div>
    );
  }

  return (
    <div
      data-slot="loading-area"
      className={cn(styles.areaRoot, className)}
      aria-busy={loading}
      {...props}
    >
      {children}
      {loading ? (
        <div
          className={cn(styles.areaOverlay, overlayClassName)}
          role="status"
          aria-live="polite"
        >
          <LoadingIndicator label={label} size={size} />
        </div>
      ) : null}
    </div>
  );
}

export { Loading, LoadingIndicator };
export type { LoadingIndicatorProps, LoadingProps, SpinnerSize };
