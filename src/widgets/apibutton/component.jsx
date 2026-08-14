import classNames from "classnames";
import Container from "components/services/widget/container";
import { useTranslation } from "next-i18next/pages";
import { useEffect, useRef, useState } from "react";
import { BsCheckCircleFill, BsExclamationCircleFill, BsLightningChargeFill } from "react-icons/bs";

import { formatProxyUrl } from "utils/proxy/api-helpers";

const STATUS_STYLES = {
  idle: "text-theme-700 dark:text-theme-200",
  loading: "text-theme-500 dark:text-theme-400",
  success: "text-emerald-400",
  error: "text-rose-400",
};

export default function Component({ service }) {
  const { t } = useTranslation();
  const { widget } = service;
  const { method = "GET", label, confirm = false, confirmText, resetAfter = 5000 } = widget;

  const [state, setState] = useState({ status: "idle", code: null });
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function handleClick() {
    if (state.status === "loading") return;
    if (confirm && !window.confirm(confirmText || t("apibutton.confirm"))) {
      return;
    }

    clearTimeout(resetTimer.current);
    setState({ status: "loading", code: null });

    let nextState;
    try {
      const url = formatProxyUrl(widget);
      const res = await fetch(url, { method });
      nextState = { status: res.status >= 200 && res.status < 400 ? "success" : "error", code: res.status };
    } catch {
      nextState = { status: "error", code: null };
    }

    setState(nextState);
    resetTimer.current = setTimeout(() => setState({ status: "idle", code: null }), Math.max(1000, resetAfter));
  }

  const statusLabel = {
    loading: t("apibutton.calling"),
    success: state.code,
    error: state.code ?? t("apibutton.failed"),
  }[state.status];

  return (
    <Container service={service}>
      <button
        type="button"
        onClick={handleClick}
        disabled={state.status === "loading"}
        className={classNames(
          "bg-theme-200/50 dark:bg-theme-900/20 hover:bg-theme-300/50 dark:hover:bg-theme-800/20 rounded-sm m-1 flex-1 flex flex-row items-center justify-between p-2 text-xs service-block transition-colors cursor-pointer disabled:cursor-wait",
        )}
      >
        <span className="font-bold pl-1 truncate">{label || t("apibutton.trigger")}</span>
        <span className={classNames("flex items-center gap-1 font-thin pr-1", STATUS_STYLES[state.status])}>
          {state.status === "loading" && <span className="animate-pulse">{statusLabel}</span>}
          {state.status === "success" && (
            <>
              <BsCheckCircleFill className="w-3 h-3" />
              {statusLabel}
            </>
          )}
          {state.status === "error" && (
            <>
              <BsExclamationCircleFill className="w-3 h-3" />
              {statusLabel}
            </>
          )}
          {state.status === "idle" && <BsLightningChargeFill className="w-3 h-3 opacity-60" />}
        </span>
      </button>
    </Container>
  );
}
