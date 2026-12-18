# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Search Input now fires `qld-search-input` custom event as a hook to create custom search behaviour. This is essentially a debounced `input` event with additional payload data.

- Search Input has the following parameters added to its API:
  - `form` - configure the component as a form tag.
  - `searchDelay` control the debounce timer
  - `initialSuggestions` - replaces `defaultSuggestions`
  - `dynamicSuggestions` - configuration for dynamic suggestions
  - `searchParams` - replaces `tags`
  - `useDefaultSearchHandler` - toggles the default Funnelback search suggestions handler

- New handlebars helper `stringify` to serialize objects.

### Changed

- Search Input has been rebuilt to decouple hardcoded behaviour which assumed a Funnelback back end. See [Upgrade guide]("UPGRADE.md") for details.

- Header component template now requires parameter `searchInputData` to render a Search input, rather than the prerendered HTML string `searchInput` which was unnecessary overhead for consumers. The new method is more inline with handlebars conventions. See [Upgrade guide]("UPGRADE.md") for details.

- Promotional Panel refactored to align with the UI Kit and fix layout defects. Added `headingTag` with defaults to `h2`. `variantClass` now supports and defaults to `default` variant. Markup, CSS classes and responsive styling have been updated. Custom CSS overrides (shim) may need updating. See [Upgrade guide]("UPGRADE.md") for details.

### Removed

- Search input no longer fires `qld-search-submit` because the standard `submit` already fills this role.

- Search Input has had the following parameters removed from its API:
  - `tags` - use `searchParams` instead
  - `defaultSuggestions` - use `initialSuggestions` instead
  - `hasDynamicSuggestions` - use `dynamicSuggestions` instead
  - `hasDefaultSuggestions` - use `initialSuggestions` instead
  - `dynamicSuggestionsServiceLink` - use `dynamicSuggestions` instead

### Fixed

- Removed backticks from handlebars comment blocks that caused parsing issues in Squiz.

- Form check (checkbox/radio) background and checkmark no longer use `z-index`.

- Banner no longer renders an empty breadcrumbs container when there are no breadcrumb items.

- Nested accordion groups filter bubbled collapse events and scope toggle-all actions to their own group.

- Search dynamic suggestion highlighting spacing/wrapping bug.

- Navbar no longer overlays the search suggestions dropdown.

### Accessibility

- **Skip Link:** Redesigned the component (version 2) and added examples to the Storybook page layouts with critical and warning Global Alerts present.

- **Text scaling:** Added support for OS text scaling on iOS and Android (Chrome and Safari).

- **Footer:** Improved accessibility by correcting the navigation label to `aria-label="footer navigation"`, removing the redundant label from the Follow us column, and removing duplicate screen-reader labels from its social links. Added a semantic H3 heading for Site Links and associated its parent via `aria-labelledby`; when no title is provided, the heading is screen-reader-only.

- **Radio and checkbox inputs:** Made the checked state visible in print styles.

- **Card images:** Updated accessibility by using ARIA `role` and `aria-label` attributes instead of `alt`; images without `imageAlt` are decorative and receive `aria-hidden`.

- **Accordion toggle-all:** Increased the button target size to at least 44px to meet WCAG 2.2 AAA and synchronized its `aria-expanded` state with the accordion panels.

- **Sidenav:** Set `aria-current` on the active page and changed its `aria-label` to `secondary`.

- **Video:** Reordered the component DOM to match the visual order and correct the keyboard focus order.

- **Mobile menu:** Corrected the close button's `aria-controls` attribute.

- **Search Input:** Updated keyboard behavior so Escape clears a non-empty value or hides suggestions when the value is empty, and improved the focus and tab sequence.

- **Tag (action tag):** Increased the target size to 24px to meet WCAG 2.2 AA. The AAA target size work will be applied after UI Kit is updated.

- **CSS icons:** Updated icons to remain visible in forced-colors mode (Windows High Contrast) across the `make-icon` mixin and components such as Breadcrumbs, Call to Action, Details and Form Check.

- **Tabs:** Updated to use unique, non-breaking ID and ARIA attributes.

- **In-page Alert:** Changed the warning icon to neutral black to improve contrast.
