# Upgrade guide

## [2.5.0]

### Quick Exit updates

This update implements Quick Exit design update and general bug fixes.
It contains breaking changes to the Data API in order to simplify responsive text handling. Please review below sections for upgrading.

#### Breaking changes

**Data API (`quickexit.data.json`)**

| Removed                                 | Replacement                    | Notes                                                                        |
| --------------------------------------- | ------------------------------ | ---------------------------------------------------------------------------- |
| `exitMessage`                           | `messageLong` / `messageShort` | Plain text. No more spans required. See [Responsive text](#responsive-text). |
| `exitMessageLinkText`                   | `tipsLong` / `tipsShort`       | Plain text. Only shown if `tipsHref` is set.                                 |
| `browseSafelyOnlineURL`                 | `tipsHref`                     | Renamed.                                                                     |
| `quickExitButtonText`                   | `buttonText`                   | Plain text. Defaults to `Close this site`.                                   |
| `hasIconInfo`, `hasTooltip`             | None                           | Info icon and tooltip removed.                                               |
| `qldTooltipPrompt`, `qldTooltipContent` | None                           | "What is this?" tooltip removed.                                             |

##### Responsive text

`exitMessage` and `quickExitButtonText` used to be raw HTML requiring `very-small-mobile` / `not-mobile` spans to allow the text to be responsive. Example previous data:

```
Select 'Close<span class='very-small-mobile'> this site</span>'<span class='not-mobile'> or press 'ESC' on your keyboard</span> to go to google.com.au.
```

Users can now simply supply plain text, with no responsive spans needed:

- `messageShort` is shown below `md` breakpoints.
- `messageLong` is shown at `md` and up breakpoints.
- `tipsShort` / `tipsLong` work the same way as `message...`.
- If you have the same version of text for all breakpoint, supply only one of the pair. It will be used as default value.

#### Migration example

```json
// Before
{
  "hasIconInfo": true,
  "hasTooltip": true,
  "exitMessage": "Select 'Close<span class='very-small-mobile'> this site</span>'<span class='not-mobile'> or press 'ESC' on your keyboard</span> to go to google.com.au.",
  "exitMessageLinkText": "View more tips to browse safely online.",
  "quickExitButtonText": "Close<span class='very-small-mobile'> this site</span>",
  "qldTooltipPrompt": "What is this?",
  "browseSafelyOnlineURL": "https://www.qld.gov.au/help/tips-to-browse-safely-online",
  "qldTooltipContent": "To leave this site quickly, ..."
}

// After
{
  "messageShort": "Select ‘Close this site’ to go to google.com",
  "messageLong": "Select ‘Close this site’ or press ‘Esc’ on your keyboard to go to google.com",
  "tipsShort": "View online safety tips.",
  "tipsLong": "View more tips to browse safely online.",
  "tipsHref": "https://www.qld.gov.au/help/tips-to-browse-safely-online",
  "buttonText": "Close this site"
}
```

#### Other changes

**Markup (`quickexit.hbs`)**

- The component now always renders with the `dark-alt` palette (`<div class="qld-quick-exit dark-alt">`). As per design.
- Removed elements and classes: `qg-quick-exit__tips` (now `qld-quick-exit-tips`), `has-icon-info`, `has-tooltip`, `icon-info`, `qld-quick-exit-list`, `qld-quick-exit-item`, `qld-quick-exit-input`, `qld-quick-exit-label`, and the `qld-tooltip-*` classes.
- The button is now `btn btn-primary` (was `btn btn-secondary`).
- The `container-fluid` class has been removed from `.qld-quick-exit-inner`. The element is now the `.container` itself to allow the component content to align with Bootstrap page layout content.

**Styles**

- CSS variables:
  - Still defined (`--qld-quick` prefix): `-exit-bg`, `-text-colour`, `-button-bg-colour`, `-button-bg-colour-hover`, `-button-text-colour`.
  - New: `--qld-quick-exit-z-index` (z-index of the component), `--qld-quick-exit-border-colour` (bottom border of the component).
  - Removed: `--qld-quick-exit-link-text-colour`. It is now following the default dark colour palette. Remove any override of it.
- `quickexit.scss` has been rewritten. Custom CSS targeting the old structure will no longer apply.

**Storybook**

- New `Content Page with Quick Exit` story under `Page Layout` section to demonstrate the component behaviour within a page.
- The `Forgov` story has been removed, as well as unused `customClass` in the Quickexit story.

## [Unreleased]

### Search input updates

Search Input has the following parameters added to its API:

- `form` - configure the component as a form tag.
- `searchDelay` control the debounce timer
- `initialSuggestions` - replaces `defaultSuggestions`
- `dynamicSuggestions` - configuration for dynamic suggestions
- `searchParams` - replaces `tags`

Search Input has had the following parameters removed from its API:

- `tags` - use `searchParams` instead
- `defaultSuggestions` - use `initialSuggestions` instead
- `hasDynamicSuggestions` - use `dynamicSuggestions` instead
- `hasDefaultSuggestions` - use `initialSuggestions` instead
- `dynamicSuggestionsServiceLink` - use `dynamicSuggestions` instead

#### Use of a `<form>` element

A Search input may now be rendered as form, removing the need to add you own form markup around the component. While technically it should remain compatible with any wrapping form element, it is recommended to configure the Search input as a form element.

Example data to include in configuration

```json
"form": {
    "action": "https://uat.forgov.qld.gov.au/search",
    "method": "GET"
},
"searchParams": {
    "collection": "ssqld~sp-search",
    "profile": "qld",
    "numranks": "10",
    "tiers": "off"
}
```

Once configured, you should remove any `<form>` and associated hidden `<input>` elements as these are now handled within the Search input template itself.

#### Default suggestions

Use the following guide if your current implementation relies on displaying suggestions in the provided dropdown.

`defaultSuggestions` are now `initialSuggestions`, with a different type definition. Whereas `defaultSuggestions` contained `popularServices` and `categories`, the new `initialSuggestions` is an array of generic `SuggestionGroup` objects.

```ts
type SuggestionGroup = {
  groupLabel: string;
  viewMoreLabel: string;
  viewMoreHref: string;
  items: Array<{
    label: string;
    href: string;
  }>;
};

type InitialSuggestions = SuggestionGroup[] | SuggestionGroup;
```

And so this example `defaultSuggestions` object:

```json
"defaultSuggestions": {
    "popularServicesTitle": "Popular",
    "popularServicesLink": {
        "label": "View more",
        "href": "/queenslanders"
    },
    "popularServices": [
        {
            "title": "Apply for leave now",
            "link": "https://www.forgov.qld.gov.au/submit-a-leave-application"
        },
        {
            ... etc
        }
    ],
    "categoriesTitle": "Featured",
    "categoriesLink": {
      "label": "Find out more",
      "href": "/featured",
    },
    "categories": [
        {
            "title": "Search for directives, policies, circulars, and guidelines",
            "link": "https://www.forgov.qld.gov.au/directives-policies-circulars-and-guidelines"
        },
        {
            ...etc
        }
    ]
}
```

Would become this:

```json
"initialSuggestions": [
    {
        "groupLabel": "Popular",
        "viewMoreLabel": "View more",
        "viewMoreHref": "/queenslanders",
        "items": [
            {
                "label": "Apply for leave now",
                "href": "https://www.forgov.qld.gov.au/submit-a-leave-application"
            },
            {
                ...etc
            },
        ]
    },
    {
        "groupLabel": "Featured",
        "viewMoreLabel": "Find out more",
        "viewMoreHref": "/featured",
        "items": [
            {
                "label": "Search for directives, policies, circulars, and guidelines",
                "href": "https://www.forgov.qld.gov.au/directives-policies-circulars-and-guidelines"
            },
            {
                ... etc
            }
        ]
    }
]
```

#### Dynamic suggestions

Previously default dynamic suggestions functionality was based on CSS class `.site-search`. This has been removed completely in favor of specific configuration option `dynamicSuggestions`.

Example:

```json
"dynamicSuggestions": {
    "useDefaultHandler": true,
    "autocomplete": {
      "endpoint": "https://search.qld.gov.au/s/suggest.json?collection=ssqld~sp-search&profile=qld&fmt=json&alpha=0.5",
      "itemLimit": 4
    },
    "searchResults": {
      "endpoint": "https://search.qld.gov.au/s/search.json?collection=ssqld~sp-search&profile=qld",
      "groupLabel": "Related services",
      "viewMoreHref": "https://www.qld.gov.au/services",
      "viewMoreLabel": "View more",
      "itemLimit": 4
    }
}
```

#### Header search

The Header hbs template previously required a prerendered Search input HTML string as `searchInput` parameter. This has been removed in favor of a `searchInputData` so the Header can be responsible for all rendering. `searchInputData` is a full configuration object for the searchInput component. Also removed from Header API:

- `assets` - configure `searchInputData` instead.

### Promotional Panel updates

The Promotional Panel has been reworked to fix layout defects and align with the UI Kit.
There are no breaking changes if the provided Handlebars template is being used and no custom CSS overrides (shim).
If custom CSS overrides are used on the page, please follow the guide below for updating your implementation:

#### Update summary

No breaking changes on the markup and API changes. Breaking changes may apply on custom CSS overrides (shim).

#### Changes and Custom CSS override migration notes

- The Bootstrap `.row` wrapper is replaced by `.promo-panel-container`. Remove any `.row`-based overrides.

- `variantClass` (default, light, alt, dark, dark-alt) and `contentAlignment` (content-left, content-right) are now applied as classes on the root `<section class="qld-promo-panel">`. Previously they were on the inner `.row` and `.content-panel`.
  Update any custom CSS that targets variantClass or contentAlignment classes.
  For example:
  - Update `.qld-promo-panel .row.content-left` to `.qld-promo-panel.content-left`.
  - Update `.qld-promo-panel .content-panel.dark` to `.qld-promo-panel.dark`.

- The `.promo-panel-image` class has been removed.
  - For `contained`, `indent-text` and `indent-img` the `<img>` inside `.image-panel` is now a plain `<img>` (no class). Apply your custom style with `.qld-promo-panel .image-panel img` instead.
  - For the `promo (full-image)` type, the empty DIV `<div class="promo-panel-image">` inside `.image-panel` has been removed. No custom style should be applied here.

- The Heading tag on the title is now configurable (see `headingTag` on `API changes` section below) and now has `.promo-title` class. Update any custom CSS using `.content-panel h2` to `.content-panel .promo-title`.

- The icon background colour is now driven by `--icon-body-bg-color`, previously `--icon-bg-colour`.
  `--icon-colour` property has been removed due to icon's colour is based on the variant used on the component.

- The component's content now aligns with Bootstrap's `.container` content alignment.
  Below `xxl` breakpoints, the component is full-bleed to the edge.
  At `xxl` breakpoint and above, the component has a maximum width of 100rem and rounded corners.
  With this updated version, you may find that previous custom CSS overrides for the content alignment are no longer required.

- Bootstrap negative margin utility classes have been added.
  This helps achieve the 'overlaying next section' effect when using this component on a page template.

  Use the following Bootstrap utility classes on the next element rendered after the component:
  - `py-64 mt-n64` on the parent div / section
  - `pt-64` on the inner div

  For example:

  ```html
  <!-- Promotional Panel -->
  <section class="qld-promo-panel">...</section>

  <!-- Next section after Promotional panel -->
  <section class="py-64 mt-n64">
    <div class="container pt-64"></div>
  </section>
  ```

- The component styles have been refactored to use mobile-first approach.
  Update any custom CSS overrides that use media queries, to follow mobile-first approach:
  - base style applies to mobile (no media query)
  - use `min-width` on media query instead of `max-width` to progressively override styles on larger screens

#### API changes

- `headingTag` (new) - heading element used for the title: `h2` (default), `h3`, `h4`, `h5` or `h6`. Choose the level that fits the page's heading hierarchy.
- `variantClass` now also accepts `default`, as well as existing values: `light`, `alt`, `dark`, `dark-alt`.
- A new `default` variant colour palette is available, and it is the default value when `variantClass` is not set.
- `type` defaults to `contained` when not set.
- `contentAlignment` defaults to `content-left` when not set.
  There are no breaking changes from the API update.

#### Markup changes

##### Before:

```html
<section class="qld-promo-panel indent indent-img">
  <div class="row light content-left">
    <div class="image-panel">
      <img class="promo-panel-image" />
    </div>
    <div class="content-panel light">
      <div class="main">
        <h2>Title</h2>
      </div>
    </div>
  </div>
</section>
```

##### After:

```html
<section class="qld-promo-panel light indent-img indent content-left">
  <div class="promo-panel-container">
    <div class="image-panel">
      <img />
    </div>
    <div class="content-panel">
      <div class="main">
        <h2 class="promo-title">Title</h2>
      </div>
    </div>
  </div>
</section>
```
