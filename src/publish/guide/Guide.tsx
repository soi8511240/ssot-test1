import { Switch } from "@/components/ui";
import { useTheme } from "@/providers/theme-context";

import { NavLink, Outlet } from "react-router-dom";

import { ExternalLink, ListIcon } from "lucide-react";
import { GUIDE_NAV_SECTIONS, publishGuideNavItems } from "./sampleMeta";
import { GuideScrollToSearchMatch } from "./GuideScrollToSearchMatch";
import { GuideAutoQuickMenu } from "./GuideAutoQuickMenu";
import { GuideSearch } from "./GuideSearch";
import "./guide.css";
import { useRef } from "react";

function Guide() {
  const { setTheme } = useTheme();
  const guideOutletRef = useRef<HTMLDivElement | null>(null);
  return (
    <div className="flex h-screen flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-border-brand bg-bg-canvas px-4 py-3">
        <NavLink to="/guide/ialist" className="text-text-brand font-bold shrink-0">
          Publish Guide
        </NavLink>

        <div className="min-w-0 flex-1 flex justify-center px-2">
          <GuideSearch items={publishGuideNavItems} />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="text-text-primary text-sm">다크모드 설정</span>
          <Switch
            aria-label="다크모드 설정"
            onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          />
        </div>
      </header>
      <main className="flex-1 flex gap-4 p-4 bg-bg-neutral overflow-hidden">
        <aside className="flex flex-col bg-bg-canvas rounded-lg w-60">
          <div className="guide-title">
            <NavLink
              to="/guide/ialist"
              className={({ isActive }) =>
                [
                  "rounded-2xs px-2 py-1 text-sm flex items-center font-bold justify-between",
                  isActive ? "bg-bg-brand text-text-inverse" : "hover:bg-bg-subtle",
                ]
                  .filter(Boolean)
                  .join(" ")
              }
            >
              <span>Publish ialist</span>
              <ListIcon size={16} aria-hidden />
            </NavLink>
          </div>
          <div className="flex-1 flex flex-col gap-2 overflow-y-auto my-3 px-3">
            {GUIDE_NAV_SECTIONS.map((section, sectionIndex) => {
              const items = publishGuideNavItems.filter(
                (item) => item.section === section.id,
              );
              return (
                <div key={section.id} className="contents">
                  <div
                    className={`flex items-center border-b py-3 text-sm font-bold ${
                      sectionIndex > 0 ? "mt-3" : ""
                    }`}
                  >
                    {section.label}
                    <span className="ml-1 text-text-primary">({items.length})</span>
                  </div>
                  {items.map((item, itemIndex) => {
                    // 묶음(navGroup)의 첫 항목 위에 선택되지 않는 묶음 제목을 그립니다.
                    const isGroupStart =
                      item.navGroup !== undefined &&
                      items[itemIndex - 1]?.navGroup !== item.navGroup;
                    return (
                      <div key={item.id} className="contents">
                        {isGroupStart ? (
                          <div className="flex items-center gap-2 px-2 pt-2 text-sm font-bold text-text-primary">
                            <span
                              className="h-4 w-1 rounded-2xs bg-bg-brand"
                              aria-hidden
                            />
                            {item.navGroup}
                          </div>
                        ) : null}
                        <NavLink
                          to={item.path}
                          end={item.end}
                          target={item.openInNewTab ? "_blank" : undefined}
                          rel={
                            item.openInNewTab ? "noopener noreferrer" : undefined
                          }
                          className={({ isActive }) =>
                            [
                              "rounded-2xs px-2 py-1 text-sm text-text-primary",
                              item.navGroup ? "ml-4" : "",
                              item.showExternalIcon
                                ? "flex items-center justify-between"
                                : "",
                              isActive
                                ? "bg-bg-brand text-text-inverse"
                                : "hover:bg-bg-subtle",
                            ]
                              .filter(Boolean)
                              .join(" ")
                          }
                        >
                          {item.navLabel ?? item.title}
                          {item.showExternalIcon ? (
                            <ExternalLink size={16} aria-hidden />
                          ) : null}
                        </NavLink>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </aside>

        <div
          ref={guideOutletRef}
          className="relative flex-1 rounded-lg border border-border-default bg-bg-canvas overflow-hidden"
        >
          <GuideScrollToSearchMatch />
          <Outlet />
          <GuideAutoQuickMenu hostRef={guideOutletRef} />
        </div>
      </main>
    </div>
  );
}

export { Guide };
export default Guide;
