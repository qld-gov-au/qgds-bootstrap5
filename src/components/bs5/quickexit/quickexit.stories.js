import { Quickexit } from "./Quickexit.js";
import defaultdata from "./quickexit.data.json";
import metadata from "./metadata.json";

export default {
  tags: ["autodocs", "extended"],
  title: "3. Components/Quickexit",
  render: (args) => {
    return new Quickexit(args).html;
  },
  parameters: {
    coderefs: {
      metadata,
      partialname: "quickexit", //{{> quickexit }}
    },
  },
};

/**
 * Default Loading Quickexit
 */
export const Default = {
  args: defaultdata,
};

/**
 * Dark themed Loading Quickexit
 */
export const Dark = {
  args: {
    ...defaultdata,
  },
  parameters: {
    backgrounds: {
      default: "Dark",
      values: [{ name: "Dark", value: "var(--qld-brand-primary)" }],
    },
  },
  decorators: [
    (Story) => {
      return `
      <div class="dark">
          ${Story()}
      </div>
      `;
    },
  ],
};
