import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import iconList from "./_icons.list.js";

import Handlebars from "handlebars";
import handlebarsInit from "../../../js/handlebars.init.js";

handlebarsInit(Handlebars);

const controlIcons = [
  "alert-cancel",
  "alert-success",
  "close",
  "home",
  "menu",
  "search",
  "users",
];

const renderIcon = Handlebars.compile("{{> icon}}");

describe("Icons", () => {
  it.each(controlIcons)(
    "includes control icon %s in the source list",
    (controlIcon) => {
      expect(iconList).toContain(controlIcon);
    },
  );

  it.each(controlIcons)(
    "renders %s with the supplied attributes",
    (controlIcon) => {
      const fragment = JSDOM.fragment(
        renderIcon({
          iconId: controlIcon,
          size: "md",
          ariaLabel: `${controlIcon} icon`,
          ariaHidden: "true",
        }),
      );
      const svg = fragment.querySelector("svg.qld-icon-md");
      const use = svg?.querySelector("use");

      expect(svg).not.toBeNull();
      expect(svg?.getAttribute("aria-label")).toBe(`${controlIcon} icon`);
      expect(svg?.getAttribute("aria-hidden")).toBe("true");
      expect(use?.getAttribute("href")).toBe(
        `./assets/img/icons-sprite.svg#qgds-icon-${controlIcon}`,
      );
    },
  );

  it("omits optional attributes when they are not provided", () => {
    const fragment = JSDOM.fragment(
      renderIcon({ iconId: "alert-cancel", size: "md" }),
    );
    const svg = fragment.querySelector("svg.qld-icon-md");

    expect(svg).not.toBeNull();
    expect(svg?.hasAttribute("aria-label")).toBe(false);
    expect(svg?.hasAttribute("aria-hidden")).toBe(false);
  });
});
