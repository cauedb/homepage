import classNames from "classnames";
import Container from "components/services/widget/container";

export default function Component({ service }) {
  const { widget } = service;
  const text = typeof widget?.text === "string" ? widget.text : "";
  const wrap = widget?.wrap !== false;
  const classes = widget?.classes || "h-32 sm:h-32 md:h-32 lg:h-32 xl:h-32 2xl:h-40";

  return (
    <Container service={service}>
      <div className="bg-theme-200/50 dark:bg-theme-900/20 rounded-sm m-1 flex-1 flex flex-col service-block">
        <pre
          className={classNames(
            "w-full p-2 m-0 text-xs font-mono text-theme-700 dark:text-theme-200 select-text cursor-text overflow-y-auto rounded-sm",
            wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre overflow-x-auto",
            classes,
          )}
        >
          {text}
        </pre>
      </div>
    </Container>
  );
}
