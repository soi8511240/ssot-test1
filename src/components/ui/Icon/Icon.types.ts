import * as React from "react";

const svgIcons = import.meta.glob("/src/assets/icons/*.svg", {
  eager: true,
  query: "?react",
}) as Record<string, { default: React.FC<React.SVGProps<SVGSVGElement>> }>;

export const icons = Object.fromEntries(
  Object.entries(svgIcons).map(([path, component]) => {
    const name = path.split("/").pop()?.replace(".svg", "") || "";
    return [name, component.default];
  })
);

export type IconName =
  | "add"
  | "add-circle"
  | "add-work"
  | "admin"
  | "ai-agent-line"
  | "ai-filled"
  | "arrow-down"
  | "arrow-left-line"
  | "arrow-left-right"
  | "arrow-roadmap"
  | "arrow-up"
  | "attachment"
  | "bell"
  | "box"
  | "btn-close"
  | "bulb"
  | "calculator"
  | "calculator-on"
  | "calendar"
  | "chart-histogram"
  | "check-fill"
  | "check-line"
  | "check-mark"
  | "checkbox-circle"
  | "checkbox-circle-fill"
  | "checkbox-circle-line"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "close-circle"
  | "comment"
  | "cross"
  | "cross-circle"
  | "dashboard"
  | "datepicker-left"
  | "datepicker-left-double"
  | "datepicker-right"
  | "datepicker-right-double"
  | "desktop-icon"
  | "document"
  | "enter"
  | "error-warning"
  | "error-warning-fill"
  | "folder"
  | "folder-check"
  | "id-badge"
  | "identification-on"
  | "loader"
  | "logo"
  | "maximize"
  | "menu-dots"
  | "menu-dots-vertical"
  | "menu-fold"
  | "menu-unfold"
  | "mic"
  | "minimize"
  | "minus"
  | "options"
  | "plump-ai-generate"
  | "plump-ai-technology-spark"
  | "plump-arrow-roadmap"
  | "plump-graph-bar-increase"
  | "plump-multiple-file"
  | "plump-multiple-stars"
  | "plump-task-list-edit"
  | "plus"
  | "portrait"
  | "refresh"
  | "search"
  | "send"
  | "shield-plus"
  | "sidebar-left"
  | "speak-ai"
  | "time-quarter-to"
  | "trash"
  | "user-settings"
  | "waiting-on";

export const iconNames = Object.keys(icons) as IconName[];

// Figma 아이콘 크기: 16(Plump 16·작은 버튼) / 20(버튼 안) / 24(기본) / 44(Plump 44)
export const sizeMap = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 44,
} as const;


// console.log(
//   Object.keys(icons)
//     .map((name) => `"${name}"`)
//     .join(" | ")
// );

export type SizeToken = keyof typeof sizeMap;
