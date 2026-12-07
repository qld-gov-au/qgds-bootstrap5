import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import { DirectionLinks } from "./directionLinks.js";

/**
 * Test suite for the Direction Links component.
 * Focuses on the component's rendered DOM structure and optional attributes.
 *
 * @requires vitest
 * @requires jsdom
 * @requires ./directionLinks.js
 */

describe("DirectionLinks", () => {
  // Protects the direction class and decorative-icon semantics as well as link content.
  it("renders the link destination, label, and decorative icon", () => {
    const document = JSDOM.fragment(
      new DirectionLinks({
        id: "test-direction-link",
        label: "Previous section",
        href: "#section-1",
        class: "left",
        target: "_blank",
        arialabel: "Previous section",
      }).html,
    );

    const link = document.querySelector("a.qld-dir-link");
    const icon = link?.querySelector("span.qld-icon-arrow-left");

    // Ensures the link and icon are present
    expect(link).not.toBeNull();
    expect(icon).not.toBeNull();

    // Ensures the link has the expected attributes and content
    expect(link?.classList.contains("left")).toBe(true);
    expect(link?.getAttribute("href")).toBe("#section-1");
    expect(link?.textContent.trim()).toBe("Previous section");
    expect(link?.getAttribute("id")).toBe("test-direction-link");
    expect(link?.getAttribute("target")).toBe("_blank");
    expect(link?.getAttribute("aria-label")).toBe("Previous section");
    expect(icon?.getAttribute("aria-hidden")).toBe("true");
  });

  it("omits optional target and aria-label attributes when they are not provided", () => {
    const document = JSDOM.fragment(
      new DirectionLinks({
        label: "Next section",
        href: "#section-2",
        class: "right",
      }).html,
    );

    const link = document.querySelector("a.qld-dir-link");
    expect(link).not.toBeNull();

    // Ensures the optional attributes are not present
    expect(link?.getAttribute("id")).toBeNull();
    expect(link?.getAttribute("target")).toBeNull();
    expect(link?.getAttribute("aria-label")).toBeNull();
  });
});
