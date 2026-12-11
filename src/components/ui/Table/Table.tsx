import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import styles from "./Table.module.css";

const tableVariants = cva(styles.tableContainer, {
  variants: {
    variant: {
      default: styles.variantDefault,
      sub: styles.variantSub,
    },
    orientation: {
      horizontal: styles.orientationHorizontal,
      vertical: styles.orientationVertical,
    },
  },
  defaultVariants: {
    variant: "default",
    orientation: "horizontal",
  },
});

type TableProps = React.ComponentProps<"table"> &
  VariantProps<typeof tableVariants>;

function Table({
  className,
  variant = "default",
  orientation = "horizontal",
  ...props
}: TableProps) {
  return (
    <div
      data-slot="table-container"
      data-variant={variant}
      data-orientation={orientation}
      className={cn(tableVariants({ variant, orientation }), className)}
    >
        <table data-slot="table" className={cn(styles.table)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(styles.tableHeader, className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(styles.tableBody, className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(styles.tableFooter, className)}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(styles.tableRow, className)}
      {...props}
    />
  );
}

/** 칸 정렬. 지정하지 않으면 기존 정렬(horizontal 머리글은 왼쪽, 그 밖은 브라우저 기본)을 따릅니다. */
type TableAlign = "left" | "center" | "right";

const alignClassName: Record<TableAlign, string> = {
  left: styles.alignLeft,
  center: styles.alignCenter,
  right: styles.alignRight,
};

// HTML의 deprecated align 속성 대신 data-align + 클래스로 처리합니다.
type TableHeadProps = Omit<React.ComponentProps<"th">, "align"> & {
  align?: TableAlign;
};

function TableHead({ className, align, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      data-align={align}
      className={cn(styles.tableHead, align && alignClassName[align], className)}
      {...props}
    />
  );
}

// Figma TableCell type: header → TableHead, body → TableCell, body-strong → TableCell strong
type TableCellProps = Omit<React.ComponentProps<"td">, "align"> & {
  align?: TableAlign;
  /** 굵은 내용 칸 (Figma type=body-strong, label/md-heavy 14·700). 합계·핵심 값에 씁니다. */
  strong?: boolean;
};

function TableCell({ className, align, strong, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      data-align={align}
      data-strong={strong || undefined}
      className={cn(
        styles.tableCell,
        strong && styles.strong,
        align && alignClassName[align],
        className,
      )}
      {...props}
    />
  );
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(styles.tableCaption, className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
