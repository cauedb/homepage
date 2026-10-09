// @vitest-environment jsdom

import { describe, expect, it } from "vitest";

import { renderWithProviders } from "test-utils/render-with-providers";

import Component from "./component";

describe("widgets/notepad/component", () => {
  it("renders multi-line text in a selectable <pre> block", () => {
    const service = {
      widget: {
        type: "notepad",
        text: "line one\nline two\nline three",
      },
    };

    const { container } = renderWithProviders(<Component service={service} />, { settings: { hideErrors: false } });

    const pre = container.querySelector("pre");
    expect(pre).toBeTruthy();
    expect(pre.textContent).toBe("line one\nline two\nline three");
    expect(pre.className).toContain("select-text");
    expect(pre.className).toContain("whitespace-pre-wrap");
  });

  it("uses non-wrapping whitespace when wrap is false", () => {
    const service = {
      widget: {
        type: "notepad",
        text: "col1  col2  col3",
        wrap: false,
      },
    };

    const { container } = renderWithProviders(<Component service={service} />, { settings: { hideErrors: false } });

    const pre = container.querySelector("pre");
    expect(pre.className).toContain("whitespace-pre");
    expect(pre.className).not.toContain("whitespace-pre-wrap");
  });

  it("applies custom height classes", () => {
    const service = {
      widget: {
        type: "notepad",
        text: "hello",
        classes: "h-10 w-10",
      },
    };

    const { container } = renderWithProviders(<Component service={service} />, { settings: { hideErrors: false } });

    expect(container.querySelector("pre").className).toContain("h-10 w-10");
  });

  it("renders an empty block when no text is configured", () => {
    const service = { widget: { type: "notepad" } };

    const { container } = renderWithProviders(<Component service={service} />, { settings: { hideErrors: false } });

    expect(container.querySelector("pre").textContent).toBe("");
  });
});
