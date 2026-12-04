/**
 * @file promotionalPanel.stories.js
 * @description Storybook configuration file for the Promotional Panel component.
 * @module promotionalPanel.stories
 */

import { PromotionalPanel } from "../promotionalPanel.js";
import defaultdata from "../promotionalPanel.data.json";
import metadata from "../metadata.json";

export default {
  tags: ["autodocs"],
  title: "3. Components/Promotional Panel",

  render: (args) => new PromotionalPanel(args).html,
  args: defaultdata,
  argTypes: {
    type: {
      description: "The types of layouts that this component supports",
      control: "select",
      options: ["promo", "contained", "indent-text", "indent-img"],
    },
    variantClass: {
      description: "The types of colour palette that this component supports",
      control: "select",
      options: ["default", "light", "alt", "dark", "dark-alt"],
    },
    promoImage: {
      control: "text",
      description:
        "The image to be displayed in the promotional panel. Background image for 'Promo' type.",
      defaultValue: "./assets/img/banner-example-3-to-2.jpg",
    },
    promoImageDescription: {
      control: "text",
      description:
        "Alt text for the promotional image, used on these Promo types: 'Contained', 'Indent text', and 'Indent image'.",
      defaultValue: "Promotional image description",
    },
    contentAlignment: {
      description:
        "Position of the content in the panel. Default to 'content-left'",
      control: "select",
      options: ["content-left", "content-right"],
    },
    icon: {
      control: "select",
      description:
        "Current list of usable icons available in the icon component.",
      options: ["qld-icon-design", "qld-icon-share", "qld-icon-identity"],
    },
    title: {
      control: "text",
      description: "The title of the promotional panel.",
      defaultValue: "Title goes here and has a maximum of 65 character limit",
    },
    headingTag: {
      name: "Heading Tag",
      description: "Heading tag. Can be h2, h3, h4, h5 or h6.",
      control: "select",
      options: ["h2", "h3", "h4", "h5", "h6"],
    },
    abstract: {
      control: "text",
      description: "The abstract of the promotional panel.",
      defaultValue:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tortor, leo vulputate ut odio mattis.",
    },
    body: {
      control: "text",
      description: "The body of the promotional panel.",
      defaultValue:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tortor, leo vulputate ut odio mattis. Vel suspendisse mi quisque consequat aliquet egestas.",
    },
    cta: {
      description: "The call to action objects for the promotional panel.",
      control: "object",
    },
    btn: {
      description: "The button objects for the promotional panel.",
      control: "object",
    },
  },

  /**
   * Additional parameters for the story.
   *
   * @type {Object}
   * @property {Object} design - Configuration for the design parameter.
   * @property {string} design.name - Name of the design parameter.
   * @property {string} design.type - Type of the design parameter.
   * @property {string} design.url - URL of the design parameter.
   */
  parameters: {
    coderefs: {
      metadata,
      partialname: "promotionalPanel", //{{> promotionalPanel }}
    },
  },
};

/**
 * Promotion Panel story with 'Default' colour palette
 */
export const Default = {
  args: {
    ...defaultdata,
    variantClass: "default",
  },
};

export const Light = {
  args: {
    ...defaultdata,
    variantClass: "light",
  },
};

export const Alternative = {
  args: {
    ...defaultdata,
    variantClass: "alt",
  },
};

export const Dark = {
  args: {
    ...defaultdata,
    variantClass: "dark",
  },
};

export const DarkAlternative = {
  args: {
    ...defaultdata,
    variantClass: "dark-alt",
  },
};
