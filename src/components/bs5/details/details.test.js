import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import { Details } from "./Details.js";
import mockData from "./details.data.json";

import Handlebars from "handlebars";
import handlebarsInit from "../../../js/handlebars.init.js";
handlebarsInit(Handlebars);

/**
 * Test suite for the Details component.
 * Focuses on the component's rendered DOM structure and JSON handling.
 *
 * @requires vitest
 * @requires jsdom
 * @requires ./Details.js
 * @requires ./details.data.json
 */

describe("Details", () => {
  it("renders the summary and content", () => {
    const document = JSDOM.fragment(
      new Details({
        ...mockData,
        summaryText: "More information",
        content: "<p>Additional details</p>",
      }).html,
    );

    const summary = document.querySelector("summary");
    const content = document.querySelector(".qld-details-content");

    expect(summary?.textContent.trim()).toBe("More information");
    expect(content?.textContent.trim()).toBe("Additional details");
  });

  it("opens and closes when the summary is activated", () => {
    const document = JSDOM.fragment(new Details(mockData).html);
    const details = document.querySelector("details");
    const summary = document.querySelector("summary");

    expect(details?.hasAttribute("open")).toBe(false);

    summary?.click();
    expect(details?.hasAttribute("open")).toBe(true);

    summary?.click();
    expect(details?.hasAttribute("open")).toBe(false);
  });

  it("opens initially when open is true", () => {
    const document = JSDOM.fragment(
      new Details({ ...mockData, open: true }).html,
    );

    expect(document.querySelector("details")?.hasAttribute("open")).toBe(true);
  });

  it("renders the sm size", () => {
    const document = JSDOM.fragment(
      new Details({ ...mockData, size: "sm" }).html,
    );

    const details = document.querySelector("details");
    expect(details?.classList.contains(`qld-details-sm`)).toBe(true);
  });

  it("does not add a size class when size is omitted", () => {
    const document = JSDOM.fragment(
      new Details({ ...mockData, size: undefined }).html,
    );

    const details = document.querySelector("details");
    expect(details?.classList.contains(`qld-details-sm`)).toBe(false);
  });
});
