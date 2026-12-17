/** @import {Meta, StoryObj} from "@storybook/html-vite" */
import { Header, argTypes } from "./Header.js";
import { Navbar } from "../navbar/Navbar.js";

import metadata from "./metadata.json";

// Mock data
import menu_state from "../navbar/navbar.data.json";
import searchInputData from "../searchInput/searchInput.data.json";

import masterbrand_variant from "./header.variant.masterBrand.data.json";
import subbrand_variant from "./header.variant.subBrand.data.json";
import cobrand_variant from "./header.variant.coBrand.data.json";
import endorsed_variant from "./header.variant.endorsed.data.json";
import standalone_variant from "./header.variant.standAlone.data.json";

import simple_variant from "./header.variant.simple.data.json";
import Handlebars from "handlebars";

/**
 * The QGDS Header renders a top row with a linked primary logo, optional action
 * links, and optional search and menu controls. The bottom row contains the
 * site title and subtitle when supplied.
 *
 * Pass a configuration object to `new Header(data)` or to the `header`
 * Handlebars partial. The default story also renders a separate Navbar; a
 * `menuType` of `"drawer"` adds a button targeting that navbar's `#main-nav`.
 * Supplying `searchInputData` adds a search button targeting `#qld-header-search`;
 * the search component must be rendered separately.
 *
 * @property {string} [classes] - Additional classes on the header element.
 * @property {object} [palette] - Palette names used in `qld-palette-*` classes.
 * @property {string} [palette.topRow=bold] - Top-row palette.
 * @property {string} [palette.bottomRow=default] - Bottom-row palette.
 * @property {object} [brand] - Logo and title configuration.
 * @property {string} [brand.siteTitle] - Main title shown in the bottom row.
 * @property {string} [brand.subTitle] - Subtitle shown before the site title.
 * @property {object} [brand.primaryLogo] - Linked logo shown in the top row.
 * @property {string} [brand.primaryLogo.href=https://qld.gov.au] - Logo link URL.
 * @property {string} [brand.primaryLogo.src] - Image URL; when omitted, an SVG logo is rendered.
 * @property {string} [brand.primaryLogo.variant] - SVG variant: `coa-landscape`,
 *   `coa-landscape-2lines`, or `coa-delivering-for-qld`. Defaults to `coa-landscape`.
 * @property {string} [brand.primaryLogo.ariaLabel] - Image alt text or SVG accessible label.
 * @property {object[]} [actions] - Top-row actions of type `link` or `dropdown`.
 *   Links use `label`, `href`, and an optional icon name. Dropdowns use `id`,
 *   `label`, and either `items` (`label`, `url`, and optional `target`) or
 *   `htmlContent`; `viewMore` can provide an additional `label`, `href`, and
 *   optional `target`. Dropdown labels and `htmlContent` are rendered as HTML.
 * @property {string} [menuType] - `drawer` | `megamenu`. A drawer menu type will render the menu button on all viewports.
 * @property {object} [searchInputData] - When present, renders the search control and overlay.
 *
 */

export default {
  tags: ["autodocs"],
  title: "2. Layout/Header",
  render: (args) => {
    return `
        ${new Header(args).html}
        ${new Navbar(menu_state).html}
        `;
  },
  argTypes: {
    ...argTypes,
    searchInputData: {
      table: {
        control: "object",
        category: "Search input",
        readonly: true,
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      controls: {
        exclude: ["navigation", "preHeader.globalLink.url", "mainContent.url"],
      },
      story: { height: "400px" },
    },
    coderefs: {
      metadata,
      partialname: "header", //{{> header }}
      tabs: {
        notes:
          "The QGDS Header requires the Navbar component for primary menu (refer Navbar story).",
      },
    },
    backgrounds: { disable: true },
  },
};

export const MasterBrand = {
  args: {
    ...masterbrand_variant,
    searchInputData: searchInputData,
  },
  decorators: [
    (Story) => {
      return `
        ${Story()}
      `;
    },
  ],
};

export const SubBrand = {
  args: {
    ...subbrand_variant,
    searchInputData: searchInputData,
  },
  decorators: [
    (Story) => {
      return `
        ${Story()}
      `;
    },
  ],
};

// Co brand
export const CoBrand = {
  args: {
    ...cobrand_variant,
    searchInputData: searchInputData,
  },
  decorators: [
    (Story) => {
      return `
          ${Story()}
      `;
    },
  ],
};

// Endorsed brand
export const EndorsedBrand = {
  args: {
    ...endorsed_variant,
    searchInputData: searchInputData,
  },
  decorators: [
    (Story) => {
      return `
          ${Story()}
      `;
    },
  ],
};

// Standalone
export const StandaloneBrand = {
  args: {
    ...standalone_variant,
    searchInputData: searchInputData,
  },
  decorators: [
    (Story) => {
      return `
          ${Story()}
      `;
    },
  ],
};

export const NewHeader = {
  args: {
    ...simple_variant,
    searchInputData: searchInputData,
  },
  render: (args) => {
    let header = Handlebars.compile(`{{> header }}`)(args);
    let navbar = new Navbar(menu_state).html;
    return `
        ${header}
        ${navbar}
        `;
  },
  decorators: [
    (Story) => {
      return `
          ${Story()}
      `;
    },
  ],
};
