import { beforeAll, describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import * as sass from "sass";

describe("navbar visibility with a header menu button", () => {
  let css;

  beforeAll(() => {
    css = sass.compile("src/css/main.scss", {
      loadPaths: ["node_modules"],
      logger: sass.Logger.silent,
    }).css;
  });

  it("hides the navbar when closed and shows it when opened or transitioning", () => {
    const dom = new JSDOM(`
      <style>${css}</style>
      <header class="qld-header is-header-menu-button"></header>
      <nav class="navbar navbar-expand-lg"></nav>
    `);
    const { window } = dom;
    const navbar = window.document.querySelector(".navbar");

    expect(window.getComputedStyle(navbar).display).toBe("none");
    navbar.classList.add("show");
    expect(window.getComputedStyle(navbar).display).not.toBe("none");
    navbar.classList.replace("show", "collapsing");
    expect(window.getComputedStyle(navbar).display).not.toBe("none");
    navbar.classList.replace("collapsing", "collapse");
    expect(window.getComputedStyle(navbar).display).toBe("none");
    window.close();
  });

  it("does not hide the desktop navbar when the header has no menu button", () => {
    const dom = new JSDOM(`
      <style>${css}</style>
      <header class="qld-header"></header>
      <nav class="navbar navbar-expand-lg"></nav>
    `);
    const { window } = dom;
    const navbar = window.document.querySelector(".navbar");

    expect(window.getComputedStyle(navbar).display).not.toBe("none");
    window.close();
  });
});
