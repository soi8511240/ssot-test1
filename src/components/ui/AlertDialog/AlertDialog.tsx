import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import * as React from "react";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon/Icon";
import styles from "./AlertDialog.module.css";

type AlertDialogProps = React.ComponentProps<typeof AlertDialogPrimitive.Root>;
type AlertDialogTriggerProps = React.ComponentProps<typeof AlertDialogPrimitive.Trigger>;
type AlertDialogPortalProps = React.ComponentProps<typeof AlertDialogPrimitive.Portal>;
type AlertDialogOverlayProps = React.ComponentProps<typeof AlertDialogPrimitive.Overlay>;
type AlertDialogContentProps = React.ComponentProps<typeof AlertDialogPrimitive.Content> & {
  size?: "default" | "sm";
  showCloseButton?: boolean;
};
type AlertDialogHeaderProps = React.ComponentProps<"div">;
type AlertDialogFooterProps = React.ComponentProps<"div">;
type AlertDialogTitleProps = React.ComponentProps<typeof AlertDialogPrimitive.Title>;
type AlertDialogDescriptionProps = React.ComponentProps<typeof AlertDialogPrimitive.Description>;
type AlertDialogMediaProps = React.ComponentProps<"div">;
type AlertDialogButtonProps = Pick<React.ComponentProps<typeof Button>, "variant" | "size">;
type AlertDialogActionProps = React.ComponentProps<typeof AlertDialogPrimitive.Action> &
  AlertDialogButtonProps;
type AlertDialogCancelProps = React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
  AlertDialogButtonProps;

function AlertDialog({
  ...props
}: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function AlertDialogTrigger({
  ...props
}: AlertDialogTriggerProps) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
}

function AlertDialogPortal({
  ...props
}: AlertDialogPortalProps) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
}

function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogOverlayProps) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(styles.alertDialogOverlay, className)}
      {...props}
    />
  );
}

function AlertDialogContent({
  className,
  children,
  size = "default",
  showCloseButton = true,
  ...props
}: AlertDialogContentProps) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(styles.alertDialogContent, className)}
        {...props}
      >
        {showCloseButton && (
          <AlertDialogPrimitive.Cancel
            className={styles.closeButton}
            aria-label="닫기"
          >
            <Icon name="btn-close" size="md" aria-hidden />
          </AlertDialogPrimitive.Cancel>
        )}
        {children}
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  );
}

function AlertDialogHeader({
  className,
  ...props
}: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(styles.alertDialogHeader, className)}
      {...props}
    />
  );
}

function AlertDialogFooter({
  className,
  ...props
}: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(styles.alertDialogFooter, className)}
      {...props}
    />
  );
}

function AlertDialogTitle({
  className,
  ...props
}: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(styles.alertDialogTitle, className)}
      {...props}
    />
  );
}

function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(styles.alertDialogDescription, className)}
      {...props}
    />
  );
}

function AlertDialogMedia({
  className,
  ...props
}: AlertDialogMediaProps) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(styles.alertDialogMedia, className)}
      {...props}
    />
  );
}

function AlertDialogAction({
  className,
  variant = "solid",
  size = "md",
  ...props
}: AlertDialogActionProps) {
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Action
        data-slot="alert-dialog-action"
        className={cn(styles.alertDialogAction, className)}
        {...props}
      />
    </Button>
  );
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "md",
  ...props
}: AlertDialogCancelProps) {
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Cancel
        data-slot="alert-dialog-cancel"
        className={cn(className)}
        {...props}
      />
    </Button>
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
export type {
  AlertDialogActionProps,
  AlertDialogCancelProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogMediaProps,
  AlertDialogOverlayProps,
  AlertDialogPortalProps,
  AlertDialogProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
};
