// Route definitions are exported for reuse in tests (MemoryRouter) and app router.
import { RootLayout } from "../components/layout/RootLayout";
import { Navigate } from "react-router-dom";
import { lazy, Suspense, type ComponentType } from "react";

// Publish Sample Pages
import { DefaultLayout } from "@/components/layout/DefaultLayout";
import { PageLayoutBasic } from "@/components/layout/pageLayoutBasic/";
import Guide from "@/publish/guide/Guide";
import PublishingList from "@/publish/guide/PublishingList";
import SampleAccordionPage from "@/publish/guide/components/sampleAccordion";
import SampleCollapsiblePage from "@/publish/guide/components/sampleCollapsible";
import SampleCheckboxPage from "@/publish/guide/components/sampleCheckbox";
import SampleChipPage from "@/publish/guide/components/sampleChip";
import SampleDatePickerPage from "@/publish/guide/components/sampleDatePicker";
import SampleEmptyStatePage from "@/publish/guide/components/sampleEmptyState";
import SampleModalPage from "@/publish/guide/components/sampleModal";
import SampleIconPage from "@/publish/guide/components/SampleIcon";
import SampleTextFieldPage from "@/publish/guide/components/sampleTextField";
import SampleInputStepperPage from "@/publish/guide/components/sampleInputStepper";
import SampleLoadingPage from "@/publish/guide/components/sampleLoading";
import SampleTextareaPage from "@/publish/guide/components/sampleTextarea";
import SampleLayout from "@/publish/guide/layout/sampleLayout";
import SampleLayoutBasicPage from "@/publish/guide/layout/sampleLayoutBasic";
import SamplePageChangePanelPage from "@/publish/guide/components/samplePageChangePanel";
import SamplePaginationPage from "@/publish/guide/components/samplePagination";
import SampleRadioPage from "@/publish/guide/components/sampleRadio";
import SampleScrollAreaPage from "@/publish/guide/components/sampleScrollArea";
import SampleSelectPage from "@/publish/guide/components/sampleSelect";
import SampleSwitchPage from "@/publish/guide/components/sampleToggle";
import SampleButtonPage from "@/publish/guide/components/sampleButton";
import SampleIconButtonPage from "@/publish/guide/components/sampleIconButton";
import SampleLinkButtonPage from "@/publish/guide/components/sampleLinkButton";
import SampleCapsuleButtonPage from "@/publish/guide/components/sampleCapsuleButton";
import SampleMenuButtonPage from "@/publish/guide/components/sampleMenuButton";
import SampleCountButtonPage from "@/publish/guide/components/sampleCountButton";
import SampleRemoveButtonPage from "@/publish/guide/components/sampleRemoveButton";
import SampleAiButtonPage from "@/publish/guide/components/sampleAiButton";
import SampleIconTogglePage from "@/publish/guide/components/sampleIconToggle";
import SampleBadgePage from "@/publish/guide/components/sampleBadge";
import SampleCountBadgePage from "@/publish/guide/components/sampleCountBadge";
import SampleStatusDotPage from "@/publish/guide/components/sampleStatusDot";
import SampleConditionChipPage from "@/publish/guide/components/sampleConditionChip";
import SampleAvatarPage from "@/publish/guide/components/sampleAvatar";
import SampleCustomerAvatarPage from "@/publish/guide/components/sampleCustomerAvatar";
import SampleBrandMarkPage from "@/publish/guide/components/sampleBrandMark";
import SampleAiMessagePage from "@/publish/guide/components/sampleAiMessage";
import SampleGlobalNavPage from "@/publish/guide/components/sampleGlobalNav";
import SampleNavItemPage from "@/publish/guide/components/sampleNavItem";
import SampleSectionLabelPage from "@/publish/guide/components/sampleSectionLabel";
import SampleQuickItemPage from "@/publish/guide/components/sampleQuickItem";
import SampleWorkItemPage from "@/publish/guide/components/sampleWorkItem";
import SampleUserProfilePage from "@/publish/guide/components/sampleUserProfile";
import SampleWorkspaceTabPage from "@/publish/guide/components/sampleWorkspaceTab";
import SampleConversationHeaderPage from "@/publish/guide/components/sampleConversationHeader";
import SampleCanvasHeaderPage from "@/publish/guide/components/sampleCanvasHeader";
import SamplePanelControlsPage from "@/publish/guide/components/samplePanelControls";
import SampleComposerPage from "@/publish/guide/components/sampleComposer";
import SampleChatMessagePage from "@/publish/guide/components/sampleChatMessage";
import SampleSuggestedActionPage from "@/publish/guide/components/sampleSuggestedAction";
import SampleQuickPromptPage from "@/publish/guide/components/sampleQuickPrompt";
import SamplePromptCardPage from "@/publish/guide/components/samplePromptCard";
import SampleWorkCardPage from "@/publish/guide/components/sampleWorkCard";
import SampleInteractiveCardPage from "@/publish/guide/components/sampleInteractiveCard";
import SampleEvidenceCardPage from "@/publish/guide/components/sampleEvidenceCard";
import SamplePriorityCardPage from "@/publish/guide/components/samplePriorityCard";
import SampleRowPage from "@/publish/guide/components/sampleRow";
import SampleColumnPage from "@/publish/guide/components/sampleColumn";
import SampleListPage from "@/publish/guide/components/sampleList";
import SampleDividerPage from "@/publish/guide/components/sampleDivider";
import SampleImagePage from "@/publish/guide/components/sampleImage";
import SampleSuggestionHeaderPage from "@/publish/guide/components/sampleSuggestionHeader";
import SampleInfoRowPage from "@/publish/guide/components/sampleInfoRow";
import SampleCardPage from "@/publish/guide/components/sampleCard";
import SampleChartPage from "@/publish/guide/components/sampleChart";
import SampleTablePage from "@/publish/guide/components/sampleTable";
import SampleTabsPage from "@/publish/guide/components/sampleTabs";
import SampleAlertDialogPage from "@/publish/guide/components/sampleAlertDialog";
import SamplePortalPage from "@/publish/guide/components/samplePortal";
import SampleBasePage from "@/publish/guide/components/sampleBase";
import SampleNamingConventionPage from "@/publish/guide/components/sampleNamingConvention";
import SampleTailwindStrategyPage from "@/publish/guide/components/sampleTailwindStrategy";
import SampleFontPage from "@/publish/guide/components/SampleFont";
import SampleColorPage from "@/publish/guide/components/SampleColor";
import SampleFolderStructurePage from "@/publish/guide/components/sampleFolderStructure";
import SampleUseHtmlRootClass from "@/publish/guide/hooks/sampleUseHtmlRootClass";
import SampleUseHtmlTag from "@/publish/guide/hooks/sampleUseHtmlTag";
import SampleUseLayoutClass from "@/publish/guide/hooks/sampleUseLayoutClass";
import SampleUseMediaDevice from "@/publish/guide/hooks/sampleUseMediaDevice";
import SampleUseNearestScrollableMetrics from "@/publish/guide/hooks/sampleUseNearestScrollableMetrics";
import SampleUseRemainingHeight from "@/publish/guide/hooks/sampleUseRemainingHeight";
import SampleUseScrollSpy from "@/publish/guide/hooks/sampleUseScrollSpy";
import SampleTooltipPage from "@/publish/guide/components/sampleTooltip";
import SampleSliderPage from "@/publish/guide/components/sampleSlider";
import SampleToastPage from "@/publish/guide/components/sampleToast";
import SamplePopoverPage from "@/publish/guide/components/samplePopover";
import SampleSkeletonPage from "@/publish/guide/components/sampleSkeleton";
import SampleSortableListPage from "@/publish/guide/components/sampleSortableList";
import SamplePageScrollSpy from "@/publish/guide/pageFeatures/samplePageScrollSpy";
import SampleScrollTopButtonPage from "@/publish/guide/pageFeatures/sampleScrollTopButton";
import SampleSvgColorPage from "@/publish/guide/pageFeatures/sampleSvgColor";
import SampleSwiperPage from "@/publish/guide/components/sampleSwiper";
import SampleTextListPage from "@/publish/guide/components/sampleTextList";
import SampleTreeViewPage from "@/publish/guide/components/sampleTreeView";
import { publishGuideNavItems } from "@/publish/guide/sampleMeta";
import { publishingList } from "@/publish/guide/publishing";
import { RouteTitleSync } from "./RouteTitleSync";

const titleByPath = publishGuideNavItems.reduce<Record<string, string>>(
  (acc, item) => {
    acc[item.path] = item.title;
    return acc;
  },
  {},
);

// 퍼블리싱 페이지 제목: src/publish/guide/publishing.ts의 name 사용
const publishingTitleByPath = Object.fromEntries(
  publishingList.map((page) => [page.path, page.name]),
) as Record<string, string>;

function getGuideChildTitle(path: string) {
  return titleByPath[`/guide/${path}`];
}

// 차트 라이브러리 비교 샘플: 라이브러리가 커서 해당 메뉴를 열 때만 불러옵니다.
const chartLibraryPages: { path: string; Page: ComponentType }[] = [
  { path: "chart/chartjs", Page: lazy(() => import("@/publish/guide/components/sampleChartChartjs")) },
  { path: "chart/echarts", Page: lazy(() => import("@/publish/guide/components/sampleChartEcharts")) },
  { path: "chart/nivo", Page: lazy(() => import("@/publish/guide/components/sampleChartNivo")) },
  { path: "chart/visx", Page: lazy(() => import("@/publish/guide/components/sampleChartVisx")) },
  { path: "chart/d3", Page: lazy(() => import("@/publish/guide/components/sampleChartD3")) },
  { path: "chart/victory", Page: lazy(() => import("@/publish/guide/components/sampleChartVictory")) },
  {
    path: "chart/lightweight-charts",
    Page: lazy(() => import("@/publish/guide/components/sampleChartLightweightCharts")),
  },
  { path: "chart/apexcharts", Page: lazy(() => import("@/publish/guide/components/sampleChartApexcharts")) },
  { path: "chart/highcharts", Page: lazy(() => import("@/publish/guide/components/sampleChartHighcharts")) },
];

const chartLibraryChildren = chartLibraryPages.map(({ path, Page }) => ({
  path,
  element: (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  ),
  handle: { title: getGuideChildTitle(path) },
}));

type GuidePageModule = {
  default: ComponentType;
};

const publishPagesChildren = Object.entries(
  import.meta.glob<GuidePageModule>("/src/publish/pages/**/*.tsx", {
    eager: true,
  }),
)
  .map(([filePath, module]) => {
    const relativePath = filePath
      .replace("/src/publish/pages/", "")
      .replace(/\.tsx$/, "");
    const routePath = relativePath.replace(/\/index$/, "");
    const PageComponent = module.default;

    return {
      path: routePath,
      element: <PageComponent />,
      handle: {
        title:
          titleByPath[`/pages/${routePath}`] ??
          publishingTitleByPath[`/publish/${routePath}`] ??
          routePath,
      },
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

const firstPublishPagePath = publishPagesChildren[0]?.path;
export const routes = [
  {
    path: "/",
    element: (
      <>
        <RouteTitleSync />
        <RootLayout />
      </>
    ),
    handle: { title: "Home" },
    children: [
      { index: true, element: <Navigate to="/guide/ialist" replace /> },
    ],
  },

  {
    path: "/guide",
    element: (
      <>
        <RouteTitleSync />
        <Guide />
      </>
    ),
    handle: { title: "Guide" },
    children: [
      {
        index: true,
        element: <Navigate to="/guide/ialist" replace />,
      },
      {
        path: "ialist",
        element: <PublishingList />,
        handle: { title: "List" },
      },
      {
        path: "accordion",
        element: <SampleAccordionPage />,
        handle: { title: getGuideChildTitle("accordion") },
      },
      {
        path: "collapsible",
        element: <SampleCollapsiblePage />,
        handle: { title: getGuideChildTitle("collapsible") },
      },
      {
        path: "button",
        element: <SampleButtonPage />,
        handle: { title: getGuideChildTitle("button") },
      },
      {
        path: "icon-button",
        element: <SampleIconButtonPage />,
        handle: { title: getGuideChildTitle("icon-button") },
      },
      {
        path: "link-button",
        element: <SampleLinkButtonPage />,
        handle: { title: getGuideChildTitle("link-button") },
      },
      {
        path: "capsule-button",
        element: <SampleCapsuleButtonPage />,
        handle: { title: getGuideChildTitle("capsule-button") },
      },
      {
        path: "menu-button",
        element: <SampleMenuButtonPage />,
        handle: { title: getGuideChildTitle("menu-button") },
      },
      {
        path: "count-button",
        element: <SampleCountButtonPage />,
        handle: { title: getGuideChildTitle("count-button") },
      },
      {
        path: "remove-button",
        element: <SampleRemoveButtonPage />,
        handle: { title: getGuideChildTitle("remove-button") },
      },
      {
        path: "ai-button",
        element: <SampleAiButtonPage />,
        handle: { title: getGuideChildTitle("ai-button") },
      },
      {
        path: "icon-toggle",
        element: <SampleIconTogglePage />,
        handle: { title: getGuideChildTitle("icon-toggle") },
      },
      {
        path: "badge",
        element: <SampleBadgePage />,
        handle: { title: getGuideChildTitle("badge") },
      },
      {
        path: "count-badge",
        element: <SampleCountBadgePage />,
        handle: { title: getGuideChildTitle("count-badge") },
      },
      {
        path: "status-dot",
        element: <SampleStatusDotPage />,
        handle: { title: getGuideChildTitle("status-dot") },
      },
      {
        path: "condition-chip",
        element: <SampleConditionChipPage />,
        handle: { title: getGuideChildTitle("condition-chip") },
      },
      {
        path: "avatar",
        element: <SampleAvatarPage />,
        handle: { title: getGuideChildTitle("avatar") },
      },
      {
        path: "customer-avatar",
        element: <SampleCustomerAvatarPage />,
        handle: { title: getGuideChildTitle("customer-avatar") },
      },
      {
        path: "brand-mark",
        element: <SampleBrandMarkPage />,
        handle: { title: getGuideChildTitle("brand-mark") },
      },
      {
        path: "ai-message",
        element: <SampleAiMessagePage />,
        handle: { title: getGuideChildTitle("ai-message") },
      },
      {
        path: "patterns/global-nav",
        element: <SampleGlobalNavPage />,
        handle: { title: getGuideChildTitle("patterns/global-nav") },
      },
      {
        path: "patterns/nav-item",
        element: <SampleNavItemPage />,
        handle: { title: getGuideChildTitle("patterns/nav-item") },
      },
      {
        path: "patterns/section-label",
        element: <SampleSectionLabelPage />,
        handle: { title: getGuideChildTitle("patterns/section-label") },
      },
      {
        path: "patterns/quick-item",
        element: <SampleQuickItemPage />,
        handle: { title: getGuideChildTitle("patterns/quick-item") },
      },
      {
        path: "patterns/work-item",
        element: <SampleWorkItemPage />,
        handle: { title: getGuideChildTitle("patterns/work-item") },
      },
      {
        path: "patterns/user-profile",
        element: <SampleUserProfilePage />,
        handle: { title: getGuideChildTitle("patterns/user-profile") },
      },
      {
        path: "patterns/workspace-tab",
        element: <SampleWorkspaceTabPage />,
        handle: { title: getGuideChildTitle("patterns/workspace-tab") },
      },
      {
        path: "patterns/conversation-header",
        element: <SampleConversationHeaderPage />,
        handle: { title: getGuideChildTitle("patterns/conversation-header") },
      },
      {
        path: "patterns/canvas-header",
        element: <SampleCanvasHeaderPage />,
        handle: { title: getGuideChildTitle("patterns/canvas-header") },
      },
      {
        path: "patterns/panel-controls",
        element: <SamplePanelControlsPage />,
        handle: { title: getGuideChildTitle("patterns/panel-controls") },
      },
      {
        path: "patterns/composer",
        element: <SampleComposerPage />,
        handle: { title: getGuideChildTitle("patterns/composer") },
      },
      {
        path: "patterns/chat-message",
        element: <SampleChatMessagePage />,
        handle: { title: getGuideChildTitle("patterns/chat-message") },
      },
      {
        path: "patterns/suggested-action",
        element: <SampleSuggestedActionPage />,
        handle: { title: getGuideChildTitle("patterns/suggested-action") },
      },
      {
        path: "patterns/quick-prompt",
        element: <SampleQuickPromptPage />,
        handle: { title: getGuideChildTitle("patterns/quick-prompt") },
      },
      {
        path: "patterns/prompt-card",
        element: <SamplePromptCardPage />,
        handle: { title: getGuideChildTitle("patterns/prompt-card") },
      },
      {
        path: "patterns/work-card",
        element: <SampleWorkCardPage />,
        handle: { title: getGuideChildTitle("patterns/work-card") },
      },
      {
        path: "patterns/interactive-card",
        element: <SampleInteractiveCardPage />,
        handle: { title: getGuideChildTitle("patterns/interactive-card") },
      },
      {
        path: "patterns/evidence-card",
        element: <SampleEvidenceCardPage />,
        handle: { title: getGuideChildTitle("patterns/evidence-card") },
      },
      {
        path: "patterns/priority-card",
        element: <SamplePriorityCardPage />,
        handle: { title: getGuideChildTitle("patterns/priority-card") },
      },
      {
        path: "a2ui/row",
        element: <SampleRowPage />,
        handle: { title: getGuideChildTitle("a2ui/row") },
      },
      {
        path: "a2ui/column",
        element: <SampleColumnPage />,
        handle: { title: getGuideChildTitle("a2ui/column") },
      },
      {
        path: "a2ui/list",
        element: <SampleListPage />,
        handle: { title: getGuideChildTitle("a2ui/list") },
      },
      {
        path: "a2ui/divider",
        element: <SampleDividerPage />,
        handle: { title: getGuideChildTitle("a2ui/divider") },
      },
      {
        path: "a2ui/image",
        element: <SampleImagePage />,
        handle: { title: getGuideChildTitle("a2ui/image") },
      },
      {
        path: "patterns/suggestion-header",
        element: <SampleSuggestionHeaderPage />,
        handle: { title: getGuideChildTitle("patterns/suggestion-header") },
      },
      {
        path: "patterns/info-row",
        element: <SampleInfoRowPage />,
        handle: { title: getGuideChildTitle("patterns/info-row") },
      },
      {
        path: "card",
        element: <SampleCardPage />,
        handle: { title: getGuideChildTitle("card") },
      },
      {
        path: "chart",
        element: <SampleChartPage />,
        handle: { title: getGuideChildTitle("chart") },
      },
      ...chartLibraryChildren,
      {
        path: "alert-dialog",
        element: <SampleAlertDialogPage />,
        handle: { title: getGuideChildTitle("alert-dialog") },
      },
      {
        path: "modal",
        element: <SampleModalPage />,
        handle: { title: getGuideChildTitle("modal") },
      },
      {
        path: "checkbox",
        element: <SampleCheckboxPage />,
        handle: { title: getGuideChildTitle("checkbox") },
      },
      {
        path: "chip",
        element: <SampleChipPage />,
        handle: { title: getGuideChildTitle("chip") },
      },
      {
        path: "datepicker",
        element: <SampleDatePickerPage />,
        handle: { title: getGuideChildTitle("datepicker") },
      },
      {
        path: "empty-state",
        element: <SampleEmptyStatePage />,
        handle: { title: getGuideChildTitle("empty-state") },
      },
      {
        path: "icon",
        element: <SampleIconPage />,
        handle: { title: getGuideChildTitle("icon") },
      },
      {
        path: "text-field",
        element: <SampleTextFieldPage />,
        handle: { title: getGuideChildTitle("text-field") },
      },
      {
        path: "input-stepper",
        element: <SampleInputStepperPage />,
        handle: { title: getGuideChildTitle("input-stepper") },
      },
      {
        path: "loading",
        element: <SampleLoadingPage />,
        handle: { title: getGuideChildTitle("loading") },
      },
      {
        path: "textarea",
        element: <SampleTextareaPage />,
        handle: { title: getGuideChildTitle("textarea") },
      },
      {
        path: "radio",
        element: <SampleRadioPage />,
        handle: { title: getGuideChildTitle("radio") },
      },
      {
        path: "select",
        element: <SampleSelectPage />,
        handle: { title: getGuideChildTitle("select") },
      },
      {
        path: "switch",
        element: <SampleSwitchPage />,
        handle: { title: getGuideChildTitle("switch") },
      },
      {
        path: "slider",
        element: <SampleSliderPage />,
        handle: { title: getGuideChildTitle("slider") },
      },
      {
        path: "tabs",
        element: <SampleTabsPage />,
        handle: { title: getGuideChildTitle("tabs") },
      },
      {
        path: "table",
        element: <SampleTablePage />,
        handle: { title: getGuideChildTitle("table") },
      },
      {
        path: "scrollarea",
        element: <SampleScrollAreaPage />,
        handle: { title: getGuideChildTitle("scrollarea") },
      },
      {
        path: "pagination",
        element: <SamplePaginationPage />,
        handle: { title: getGuideChildTitle("pagination") },
      },
      {
        path: "pagechangepanel",
        element: <SamplePageChangePanelPage />,
        handle: { title: getGuideChildTitle("pagechangepanel") },
      },
      {
        path: "portal",
        element: <SamplePortalPage />,
        handle: { title: getGuideChildTitle("portal") },
      },
      {
        path: "base",
        element: <SampleBasePage />,
        handle: { title: getGuideChildTitle("base") },
      },
      {
        path: "tailwind-strategy",
        element: <SampleTailwindStrategyPage />,
        handle: { title: getGuideChildTitle("tailwind-strategy") },
      },
      {
        path: "naming-convention",
        element: <SampleNamingConventionPage />,
        handle: { title: getGuideChildTitle("naming-convention") },
      },
      {
        path: "font",
        element: <SampleFontPage />,
        handle: { title: getGuideChildTitle("font") },
      },
      {
        path: "color",
        element: <SampleColorPage />,
        handle: { title: getGuideChildTitle("color") },
      },
      {
        path: "folder-structure",
        element: <SampleFolderStructurePage />,
        handle: { title: getGuideChildTitle("folder-structure") },
      },
      {
        path: "hooks",
        element: <Navigate to="/guide/hooks/use-remaining-height" replace />,
      },
      {
        path: "hooks/use-remaining-height",
        element: <SampleUseRemainingHeight />,
        handle: {
          title: getGuideChildTitle("hooks/use-remaining-height"),
        },
      },
      {
        path: "hooks/use-nearest-scrollable-metrics",
        element: <SampleUseNearestScrollableMetrics />,
        handle: {
          title: getGuideChildTitle("hooks/use-nearest-scrollable-metrics"),
        },
      },
      {
        path: "hooks/use-scroll-spy",
        element: <SampleUseScrollSpy />,
        handle: { title: getGuideChildTitle("hooks/use-scroll-spy") },
      },
      {
        path: "hooks/use-media-device",
        element: <SampleUseMediaDevice />,
        handle: { title: getGuideChildTitle("hooks/use-media-device") },
      },
      {
        path: "hooks/use-html-root-class",
        element: <SampleUseHtmlRootClass />,
        handle: { title: getGuideChildTitle("hooks/use-html-root-class") },
      },
      {
        path: "hooks/use-html-tag",
        element: <SampleUseHtmlTag />,
        handle: { title: getGuideChildTitle("hooks/use-html-tag") },
      },
      {
        path: "hooks/use-layout-class",
        element: <SampleUseLayoutClass />,
        handle: { title: getGuideChildTitle("hooks/use-layout-class") },
      },
      {
        path: "tooltip",
        element: <SampleTooltipPage />,
        handle: { title: getGuideChildTitle("tooltip") },
      },
      {
        path: "toast",
        element: <SampleToastPage />,
        handle: { title: getGuideChildTitle("toast") },
      },
      {
        path: "popover",
        element: <SamplePopoverPage />,
        handle: { title: getGuideChildTitle("popover") },
      },
      {
        path: "skeleton",
        element: <SampleSkeletonPage />,
        handle: { title: getGuideChildTitle("skeleton") },
      },
      {
        path: "sortable-list",
        element: <SampleSortableListPage />,
        handle: { title: getGuideChildTitle("sortable-list") },
      },
      {
        path: "page-scroll-spy",
        element: <SamplePageScrollSpy />,
        handle: { title: getGuideChildTitle("page-scroll-spy") },
      },
      {
        path: "scroll-top-button",
        element: <SampleScrollTopButtonPage />,
        handle: { title: getGuideChildTitle("scroll-top-button") },
      },
      {
        path: "svg-color",
        element: <SampleSvgColorPage />,
        handle: { title: getGuideChildTitle("svg-color") },
      },
      {
        path: "swiper",
        element: <SampleSwiperPage />,
        handle: { title: getGuideChildTitle("swiper") },
      },
      {
        path: "tree-view",
        element: <SampleTreeViewPage />,
        handle: { title: getGuideChildTitle("tree-view") },
      },
      {
        path: "text-list",
        element: <SampleTextListPage />,
        handle: { title: getGuideChildTitle("text-list") },
      },
    ],
  },

  {
    path: "/guide",
    element: (
      <>
        <RouteTitleSync />
        <DefaultLayout />
      </>
    ),
    handle: { title: "Guide" },
    children: [
      {
        path: "layout",
        element: <SampleLayout />,
        handle: { title: getGuideChildTitle("layout") },
      },
    ],
  },
  {
    path: "/guide/layout-basic",
    element: (
      <>
        <RouteTitleSync />
        <PageLayoutBasic />
      </>
    ),
    handle: { title: "Guide" },
    children: [
      {
        index: true,
        element: <SampleLayoutBasicPage />,
        handle: { title: titleByPath["/guide/layout-basic"] },
      },
    ],
  },
  {
    path: "/publish",
    element: (
      <>
        <RouteTitleSync />
        <PageLayoutBasic />
      </>
    ),
    handle: { title: "Publish" },
    children: [
      ...(firstPublishPagePath
        ? [
            {
              index: true,
              element: (
                <Navigate to={`/publish/${firstPublishPagePath}`} replace />
              ),
            },
          ]
        : []),
      ...publishPagesChildren,
    ],
  },
];
