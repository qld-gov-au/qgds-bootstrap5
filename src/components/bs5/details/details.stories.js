/**
 * @file details.stories.js
 * @description Storybook configuration file for the Details component.
 * @module details.stories
 */

import { Details } from "./Details.js";
import defaultdata from "./details.data.json";
import metadata from "./metadata.json";
import { expect } from "storybook/test";

export default {
  tags: ["autodocs"],
  title: "3. Components/Details",
  render: (args) => new Details(args).html,
  args: { ...defaultdata, size: "md" },
  globals: {
    backgrounds: { value: "default" },
  },
  parameters: {
    coderefs: {
      metadata,
      partialname: "details", //{{> details }}
    },
    backgrounds: {
      disable: false,
    },
    docs: {},
  },
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "xl"],
      description:
        "Size of the details component (sm=44px, md=48px, lg=52px, xl=56px)",
      defaultValue: "md",
    },
  },
};

/**
 * Default Details story (collapsed)
 */
export const Default = {
  globals: { backgrounds: { value: "default" } },
};

/**
 * Details in open/expanded state
 */
export const Open = {
  args: {
    ...defaultdata,
    open: true,
  },
  globals: { backgrounds: { value: "default" } },
};

/**
 * Focus and activation interaction for the native details disclosure.
 */
export const DisclosureInteraction = {
  tags: ["!autodocs"],
  args: {
    ...defaultdata,
    open: false,
  },
  play: async ({ canvasElement, userEvent }) => {
    const details = canvasElement.querySelector("details.qld-details");
    const summary = canvasElement.querySelector("summary.qld-details-summary");

    expect(details).not.toBeNull();
    expect(summary).not.toBeNull();
    expect(details.open).toBe(false);

    await userEvent.tab();
    expect(canvasElement.ownerDocument.activeElement).toBe(summary);

    await userEvent.click(summary);
    expect(details.open).toBe(true); //Details to be open

    await userEvent.click(summary);
    expect(details.open).toBe(false); //Details to be closed
  },
};

/**
 * Details in 'Light' colour theme.
 */
export const Light = {
  args: { ...defaultdata },
  globals: { backgrounds: { value: "light" } },
  decorators: [
    (Story) => `<div class="container-fluid light">${Story()}</div>`,
  ],
};

/**
 * Details in 'Alternative' colour theme.
 */
export const Alternative = {
  args: { ...defaultdata },
  globals: { backgrounds: { value: "alt" } },
  decorators: [(Story) => `<div class="container-fluid alt">${Story()}</div>`],
};

/**
 * Details in 'Dark' colour theme.
 */
export const Dark = {
  args: { ...defaultdata },
  globals: { backgrounds: { value: "dark" } },
  decorators: [(Story) => `<div class="container-fluid dark">${Story()}</div>`],
};

/**
 * Details in 'Dark alternative' colour theme.
 */
export const DarkAlternative = {
  args: { ...defaultdata },
  globals: { backgrounds: { value: "darkAlt" } },
  decorators: [
    (Story) => `<div class="container-fluid dark-alt">${Story()}</div>`,
  ],
};
