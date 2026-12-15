import { Catalog } from "@a2ui/web_core";
import type { ReactCatalogComponent } from "@a2ui/react";

import {
  A2uiBadge,
  A2uiButton,
  A2uiCard,
  A2uiColumn,
  A2uiDivider,
  A2uiImage,
  A2uiList,
  A2uiCheckBox,
  A2uiChoicePicker,
  A2uiConditionChip,
  A2uiDateTimeInput,
  A2uiEmptyState,
  A2uiIcon,
  A2uiInfoRow,
  A2uiModal,
  A2uiEvidenceCard,
  A2uiInteractiveCard,
  A2uiPriorityCard,
  A2uiPromptCard,
  A2uiRow,
  A2uiSelect,
  A2uiSlider,
  A2uiSuggestedAction,
  A2uiSuggestionHeader,
  A2uiSwitch,
  A2uiTable,
  A2uiTabs,
  A2uiText,
  A2uiTextField,
  A2uiWorkCard,
} from "./components";

/**
 * 이 프로젝트의 a2ui 커스텀 카탈로그 (docs/a2ui.md).
 * 에이전트는 createSurface의 catalogId에 이 값을 적어야 합니다.
 * 기본 카탈로그 16개(AudioPlayer·Video 제외) + 커스텀 14개. docs/a2ui.md 2·4장
 */
export const A2UI_CATALOG_ID = "https://example.com/a2ui/ssot-demo-catalog/v1.json";

export const a2uiCatalog = new Catalog<ReactCatalogComponent>(A2UI_CATALOG_ID, "1.0", [
  A2uiRow,
  A2uiColumn,
  A2uiList,
  A2uiDivider,
  A2uiCard,
  A2uiText,
  A2uiImage,
  A2uiButton,
  A2uiTextField,
  A2uiCheckBox,
  A2uiChoicePicker,
  A2uiDateTimeInput,
  A2uiSlider,
  A2uiTabs,
  A2uiModal,
  A2uiIcon,
  A2uiPriorityCard,
  A2uiSuggestedAction,
  A2uiPromptCard,
  A2uiWorkCard,
  A2uiInteractiveCard,
  A2uiEvidenceCard,
  A2uiBadge,
  A2uiConditionChip,
  A2uiInfoRow,
  A2uiSuggestionHeader,
  A2uiEmptyState,
  A2uiSwitch,
  A2uiSelect,
  A2uiTable,
]);
