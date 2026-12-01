# Upgrade guide

## [Unreleased]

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
