import { Icon } from "@/components/ui/Icon/Icon";
import { ScrollArea } from "@/components/ui";
import type { Size } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";
import styles from "./Modal.module.css";

function Modal({
  ...props
}: ModalProps) {
  return <DialogPrimitive.Root data-slot="modal" {...props} />;
}

function ModalTrigger({
  ...props
}: ModalTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="modal-trigger" {...props} />;
}

function ModalPortal({
  ...props
}: ModalPortalProps) {
  return <DialogPrimitive.Portal data-slot="modal-portal" {...props} />;
}

function ModalClose({
  ...props
}: ModalCloseProps) {
  return <DialogPrimitive.Close data-slot="modal-close" {...props} />;
}

function ModalOverlay({
  className,
  ...props
}: ModalOverlayProps) {
  return (
    <DialogPrimitive.Overlay
      data-slot="modal-overlay"
      className={cn(styles.modalOverlay, className)}
      {...props}
    />
  );
}

// 토큰: 공통 size에서 sm·md·lg를 고르고, alert·full은 Modal 전용 값 (docs/component_token.md 1.0)
// size는 창 최대 폭 (Modal.md)
type ModalSize = Extract<Size, "sm" | "md" | "lg"> | "alert" | "full";

const modalContentVariants = cva(styles.modalContent, {
  variants: {
    size: {
      alert: styles.sizeAlert,
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
      full: styles.sizeFullscreen,
    } satisfies Record<ModalSize, string>,
  },
  defaultVariants: {
    size: "md",
  },
});

type ModalProps = React.ComponentProps<typeof DialogPrimitive.Root>;
type ModalTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>;
type ModalPortalProps = React.ComponentProps<typeof DialogPrimitive.Portal>;
type ModalCloseProps = React.ComponentProps<typeof DialogPrimitive.Close>;
type ModalOverlayProps = React.ComponentProps<typeof DialogPrimitive.Overlay>;
type ModalContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
    /** 창 최대 폭 (Modal.md) */
    size?: ModalSize;
    showCloseButton?: boolean;
  };
type ModalHeaderProps = React.ComponentProps<"div">;
type ModalBodyProps = React.ComponentProps<"div">;
type ModalFooterProps = React.ComponentProps<"div">;
type ModalTitleProps = React.ComponentProps<typeof DialogPrimitive.Title>;
type ModalDescriptionProps = React.ComponentProps<typeof DialogPrimitive.Description>;

function ModalContent({
  className,
  children,
  size = "md",
  showCloseButton = true,
  "aria-describedby": ariaDescribedby,
  ...props
}: ModalContentProps) {
  const hasTitle = hasModalPart(children, ModalTitle);
  const hasDescription = hasModalPart(children, ModalDescription);
  // Radix는 넘겨받은 aria-describedby로 자기 기본 연결(ModalDescription id)을 덮어씁니다.
  // - ModalDescription이 있으면: 밖에서 준 값이 있을 때만 넘기고, 없으면 키 자체를 넘기지 않아 기본 연결을 씁니다.
  // - 없으면: 밖에서 준 값(외부 설명 id)을 넘기고, 없으면 undefined로 Radix 경고를 끕니다.
  const describedByProps =
    hasDescription && ariaDescribedby === undefined
      ? {}
      : { "aria-describedby": ariaDescribedby };

  return (
    <ModalPortal>
      <ModalOverlay />
      <DialogPrimitive.Content
        data-slot="modal-content"
        data-size={size}
        className={cn(modalContentVariants({ size }), className)}
        {...props}
        {...describedByProps}
      >
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="modal-close-btn"
            className={styles.closeButton}
            aria-label="닫기"
          >
            <Icon name="btn-close" size="md"/>
          </DialogPrimitive.Close>
        )}
        {!hasTitle && (
          <DialogPrimitive.Title
            data-slot="modal-title"
            className={styles.visuallyHidden}
          >
            알림
          </DialogPrimitive.Title>
        )}
        {children}
      </DialogPrimitive.Content>
    </ModalPortal>
  );
}

function ModalHeader({ className, ...props }: ModalHeaderProps) {
  return (
    <div
      data-slot="modal-header"
      className={cn(styles.modalHeader, className)}
      {...props}
    />
  );
}

function ModalBody({ className, ...props }: ModalBodyProps) {
  return (
    <ScrollArea className={cn(styles.modalBodyScrollArea, className)}>
      <div data-slot="modal-body" className={cn(styles.modalBody)} {...props} />
    </ScrollArea>
  );
}

function ModalFooter({ className, ...props }: ModalFooterProps) {
  return (
    <div
      data-slot="modal-footer"
      className={cn(styles.modalFooter, className)}
      {...props}
    />
  );
}

function hasModalPart(
  children: React.ReactNode,
  part: React.ComponentType,
): boolean {
  return React.Children.toArray(children).some((child) => {
    if (React.isValidElement(child)) {
      if (child.type === part) return true;
      const nested = (child.props as { children?: React.ReactNode }).children;
      if (nested) return hasModalPart(nested, part);
    }
    return false;
  });
}

function ModalTitle({
  className,
  ...props
}: ModalTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="modal-title"
      className={cn(styles.modalTitle, className)}
      {...props}
    />
  );
}

function ModalDescription({
  className,
  ...props
}: ModalDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="modal-description"
      className={cn(styles.modalDescription, className)}
      {...props}
    />
  );
}

export {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalPortal,
  ModalTitle,
  ModalTrigger,
};
export type {
  ModalBodyProps,
  ModalCloseProps,
  ModalContentProps,
  ModalDescriptionProps,
  ModalFooterProps,
  ModalHeaderProps,
  ModalOverlayProps,
  ModalPortalProps,
  ModalProps,
  ModalSize,
  ModalTitleProps,
  ModalTriggerProps,
};
