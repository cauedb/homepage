// @vitest-environment jsdom

import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "test-utils/render-with-providers";

import Component from "./component";

function buildService(overrides = {}) {
  return {
    widget: {
      type: "multiiframe",
      name: "My Frames",
      tabs: [
        { name: "Tab One", src: "http://example.test/one" },
        { name: "Tab Two", src: "http://example.test/two" },
      ],
      ...overrides,
    },
  };
}

describe("widgets/multiiframe/component", () => {
  it("renders a button per tab and the iframe for the first tab by default", () => {
    const { container } = renderWithProviders(<Component service={buildService()} />, {
      settings: { hideErrors: false },
    });

    expect(screen.getByRole("button", { name: "Tab One" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tab Two" })).toBeInTheDocument();

    const iframe = container.querySelector("iframe");
    expect(iframe.getAttribute("src")).toBe("http://example.test/one");
    expect(iframe.getAttribute("title")).toBe("Tab One");
  });

  it("switches the iframe src when a different tab button is clicked", () => {
    const { container } = renderWithProviders(<Component service={buildService()} />, {
      settings: { hideErrors: false },
    });

    fireEvent.click(screen.getByRole("button", { name: "Tab Two" }));

    const iframe = container.querySelector("iframe");
    expect(iframe.getAttribute("src")).toBe("http://example.test/two");
    expect(iframe.getAttribute("title")).toBe("Tab Two");
  });

  it("honors the defaultTab index", () => {
    const { container } = renderWithProviders(<Component service={buildService({ defaultTab: 1 })} />, {
      settings: { hideErrors: false },
    });

    const iframe = container.querySelector("iframe");
    expect(iframe.getAttribute("src")).toBe("http://example.test/two");
  });

  it("shows an error when no tabs are configured", () => {
    renderWithProviders(<Component service={buildService({ tabs: [] })} />, { settings: { hideErrors: false } });

    expect(screen.getByText("No tabs configured for multiIframe widget")).toBeInTheDocument();
  });
});
