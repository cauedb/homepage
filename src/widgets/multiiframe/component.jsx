import classNames from "classnames";
import Container from "components/services/widget/container";
import { useEffect, useMemo, useState } from "react";

export default function Component({ service }) {
  const { widget } = service;

  const tabs = useMemo(
    () => (Array.isArray(widget?.tabs) ? widget.tabs.filter((tab) => tab?.src) : []),
    [widget?.tabs],
  );

  const initialTab = Number.isInteger(widget?.defaultTab) && widget.defaultTab < tabs.length ? widget.defaultTab : 0;
  const [activeTab, setActiveTab] = useState(initialTab);
  const [refreshTimer, setRefreshTimer] = useState(0);

  useEffect(() => {
    if (widget?.refreshInterval) {
      const interval = setInterval(
        () => setRefreshTimer((current) => current + 1),
        widget.refreshInterval < 1000 ? 1000 : widget.refreshInterval,
      );
      return () => clearInterval(interval);
    }
    return undefined;
  }, [widget?.refreshInterval]);

  if (!tabs.length) {
    return <Container service={service} error={{ message: "No tabs configured for multiIframe widget" }} />;
  }

  const currentIndex = Math.min(activeTab, tabs.length - 1);
  const current = tabs[currentIndex];

  const scrollingDisableStyle = widget?.allowScrolling === "no" ? { pointerEvents: "none", overflow: "hidden" } : {};
  const classes = widget?.classes || "h-60 sm:h-60 md:h-60 lg:h-60 xl:h-60 2xl:h-72";

  return (
    <Container service={service}>
      <div className="bg-theme-200/50 dark:bg-theme-900/20 rounded-sm m-1 flex-1 flex flex-col items-stretch justify-center text-center scheme-light service-block">
        <div className="flex flex-row flex-wrap gap-1 p-1">
          {tabs.map((tab, index) => (
            <button
              type="button"
              key={`${tab.name}-${index}`}
              onClick={() => setActiveTab(index)}
              className={classNames(
                "text-xs font-bold px-2 py-1 rounded-sm transition-colors cursor-pointer",
                index === currentIndex
                  ? "bg-theme-500/50 dark:bg-theme-700/50 text-theme-900 dark:text-white"
                  : "bg-theme-300/30 dark:bg-theme-800/30 hover:bg-theme-300/60 dark:hover:bg-theme-800/60",
              )}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <iframe
          src={current.src}
          key={`${widget?.name}-${currentIndex}-${refreshTimer}`}
          name={`${widget?.name}-${current.name}`}
          title={current.name}
          allow={widget?.allowPolicy}
          allowFullScreen={widget?.allowFullscreen}
          referrerPolicy={widget?.referrerPolicy}
          loading={widget?.loadingStrategy}
          scrolling={widget?.allowScrolling}
          style={{
            scrollingDisableStyle,
          }}
          className={`rounded-sm w-full ${classes}`}
        />
      </div>
    </Container>
  );
}
