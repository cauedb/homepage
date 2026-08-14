// @vitest-environment jsdom

import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "test-utils/render-with-providers";

import Component from "./component";

function buildService(overrides = {}) {
  return {
    name: "Restart Service",
    widget: {
      type: "apibutton",
      url: "http://example.test/restart",
      method: "POST",
      service_group: "Group",
      service_name: "Service",
      index: 0,
      label: "Restart",
      ...overrides,
    },
  };
}

describe("widgets/apibutton/component", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders the configured label and an idle state", () => {
    renderWithProviders(<Component service={buildService()} />, { settings: { hideErrors: false } });

    expect(screen.getByRole("button", { name: /Restart/i })).toBeInTheDocument();
  });

  it("calls the proxy with the configured method and shows the returned status on success", async () => {
    global.fetch.mockResolvedValue({ status: 200 });

    renderWithProviders(<Component service={buildService()} />, { settings: { hideErrors: false } });

    fireEvent.click(screen.getByRole("button", { name: /Restart/i }));

    await waitFor(() => expect(screen.getByText("200")).toBeInTheDocument());

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining("/api/services/proxy?group=Group&service=Service&index=0"),
      { method: "POST" },
    );
  });

  it("shows an error status when the response is a non-2xx/3xx code", async () => {
    global.fetch.mockResolvedValue({ status: 500 });

    renderWithProviders(<Component service={buildService()} />, { settings: { hideErrors: false } });

    fireEvent.click(screen.getByRole("button", { name: /Restart/i }));

    await waitFor(() => expect(screen.getByText("500")).toBeInTheDocument());
  });

  it("shows a failed state when the request throws (network error)", async () => {
    global.fetch.mockRejectedValue(new Error("network down"));

    renderWithProviders(<Component service={buildService()} />, { settings: { hideErrors: false } });

    fireEvent.click(screen.getByRole("button", { name: /Restart/i }));

    await waitFor(() => expect(screen.getByText("apibutton.failed")).toBeInTheDocument());
  });

  it("does not call the API when confirm is required and the user declines", () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    global.fetch.mockResolvedValue({ status: 200 });

    renderWithProviders(<Component service={buildService({ confirm: true })} />, {
      settings: { hideErrors: false },
    });

    fireEvent.click(screen.getByRole("button", { name: /Restart/i }));

    expect(global.fetch).not.toHaveBeenCalled();
  });
});
