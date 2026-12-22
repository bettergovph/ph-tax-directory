# Design system

PH Tax Directory uses the [BetterGov.ph design system](https://bettergov.ph/design). Tokens, layout and component styles keep BetterGov's names (`ed-navy`, `ed-ink`), so markup can move between BetterGov projects.

| What | Where |
| --- | --- |
| Tokens (colors, font stacks) | `src/design/tokens.ts` |
| Tailwind wiring | `tailwind.config.ts` (`colors.ed`, `fontFamily`, `maxWidth.page`) |
| Fonts, base styles, component classes | `src/index.css` |
| Layout components | `src/components/layout/` (`Header`, `Footer`, `PageMasthead`) |
| UI primitives | `src/components/ui/` (`Button`, `Card`, `Badge`, `ResultRow`) |
| Section list (nav, footer, mastheads) | `src/data/sections.ts` |
| Routes (one module per page, shared section layout) | `src/routes.ts`, `src/routes/` |
| HTML shell, meta tags, error page | `src/root.tsx`, `src/page-meta.ts` |

Use tokens instead of Tailwind's default palette. Don't use `gray-*`, `blue-*`, `green-*` and so on.

## Color

All tokens are under the `ed` namespace: `bg-ed-paper`, `text-ed-ink-2`, `border-ed-rule`.

### Core palette

| Token | Hex | Role |
| --- | --- | --- |
| `navy` | `#0b4fd9` | Links, primary buttons, focus outline, icons |
| `navy-2` | `#0a44bd` | Site strip, hero bands, button hover |
| `navy-ink` | `#08286e` | Footer, header rule, totals, form-number chips |
| `navy-tint` | `#e8efff` | Active nav, selected choices, info notices, total panels |
| `ink` | `#0c1b33` | Headings, labels, amounts |
| `ink-2` | `#2b3a55` | Body text and supporting details |
| `ink-3` | `#252629` | Mono labels (`ds-label`) |
| `paper` | `#ffffff` | Main reading surface |
| `paper-2` | `#f4f7fc` | Mastheads, toolbars, table headers, result panels |
| `rule` | `#dbe3ef` | Default borders and dividers (set globally) |
| `rule-strong` | `#9fb2cc` | Borders that need emphasis, unselected choice tiles |
| `error` | `#b42525` | **Form validation errors only** |

### Status set (added for this project)

These use BetterGov's own status scales (`success-*`, `warning-*`). Use them only when the color means something.

| Token | Hex | BetterGov name | Use |
| --- | --- | --- | --- |
| `success` | `#006939` | `success-700` | Eligible, recommended, low priority |
| `success-tint` | `#e6f7ef` | `success-50` | Background for a success panel or flag |
| `warning` | `#664a00` | `warning-800` | Text and icons: beta notices, deadlines, high priority, disclaimers |
| `warning-rule` | `#ffb900` | `warning-500` | Border of a warning notice or flag (not for text: low contrast) |
| `warning-tint` | `#fff8e6` | `warning-50` | Background for a warning notice or flag |

### Color rules

- **Red is for form errors only.** Deductions show in ink with a minus sign (`DeductionRow`). Don't color them red. "Not eligible" is neutral. `Badge variant="red"` renders as a warning.
- **Status colors carry meaning, not decoration.** Taxpayer categories, form categories and tax-rate groups don't get their own colors. They use navy or neutral flags.
- **One emphasis per panel.** A total or recommended option gets `ds-result-total` (navy border + navy tint). Other figures stay in ink.

## Typography

Fonts are self-hosted with `@fontsource-variable/*` (Latin subset only). The peso sign comes from the system font.

| Face | Tailwind class | Use |
| --- | --- | --- |
| Figtree | `font-serif-ed` (BetterGov's name; it isn't a serif) | Headings, nav links, amounts (`ds-figure`) |
| Inter | `font-sans-ed` (body default) | Body text and interface text |
| JetBrains Mono | `font-mono-ed` | Short uppercase labels, form numbers, flags, footer meta |

| Element | Style |
| --- | --- |
| Page title (`h1`, in the masthead only) | Figtree Bold, `clamp(1.625rem, 5vw, 3.5rem)`, line-height 1.04, tracking −0.02em |
| `h2` | Figtree Semibold, 19px / `md:` 24px, tracking −0.01em |
| `h3`, `h4` | Figtree Semibold, 18px |
| Body | Inter, `leading-relaxed`, `text-ed-ink` |
| Amounts | `ds-figure` = Figtree + `tabular-nums` |
| Labels | `ds-label` = JetBrains Mono 11px, uppercase, tracking 0.14em |

Headings use `text-wrap: balance`. Use sentence case for headings and labels ("Monthly gross salary", not "Monthly Gross Salary").

## Layout

```
┌ skip-link (visible on focus)
├ .site-strip            navy-2 bar: "A volunteer project by BetterGov.ph"
├ .site-header           sticky on lg+, 2px navy-ink bottom rule, the only shadow
│   ├ .site-header-brand logo │ mono product name + tagline        [Contribute]
│   ├ .site-nav          lg+: section links (3px underline when active) · related BetterGov sites ↗
│   └ .site-mobile-menu  <lg: Menu button opens section rows + Contribute / About links
├ <main id="main-content">
│   ├ .page-masthead     paper-2 band: mono context line, h1, lede
│   └ .ds-container      content, max-w-5xl column, space-y-6
│       └ …sections, then the disclaimer notice
└ .site-footer           navy-ink: brand + description + Source code │ Explore │ Resources, bottom meta bar
```

- **Container:** `.ds-container` = `max-w-page` (90rem), `px-4 md:px-6 xl:px-8`. Page content sits in a `max-w-5xl` column inside it.
- **Spacing:** sections are `space-y-6`. Cards pad `p-4 sm:p-6`. Toolbars pad `p-3 md:p-5`.
- **Nav:** every section in `SECTIONS` appears in the header nav and the footer's Explore column. Short names show from `lg` up to `xl`. Below `lg` (1024px), the nav row and the Contribute button collapse into an outlined **☰ Menu** button (`site-menu-toggle`). It opens a full-width list (`site-mobile-menu`): one row per section, the current one marked navy, then Contribute and About links. The menu closes on Escape, which returns focus to the toggle, and after navigating. Set visibility on `ds-button` elements with utility classes (`lg:hidden`, `max-lg:hidden`) in the JSX, because component CSS loses to `.ds-button`'s `display`.
- **Mastheads:** `PageMasthead` is the only place for an `h1`. Its title and lede come from `SECTIONS`. Use `variant="hero"` only for a front door.

## Shape

- **Square corners everywhere.** No `rounded-*`.
- **Borders, not shadows.** Surfaces are flat with a 1px `ed-rule` border. The sticky header is the only element with a shadow.
- **No gradients, glass or scale effects.** Hover changes color only: border goes navy, background goes navy-tint.

## Motion

Pages build in on load, and content builds in as it scrolls into view.

- **`.enter`**: the element fades in while rising 28px, over 1s with `cubic-bezier(0.16, 1, 0.3, 1)`. It's CSS only and needs no JavaScript.
- **Stagger:** `style={enterDelay(seconds)}` from `src/utils/enter.ts` sets `--d`. The page banner runs context label at 0s → title at 0.08s → lede at 0.2s → extra content at 0.3s → aside at 0.36s. The page content follows at 0.3s.
- **Replays on every section change:** `<main>` is keyed by section in the section layout (`src/routes/_section.tsx`). Switching tax type inside the calculators doesn't replay it.
- **`.reveal`** (scroll build): `useReveal()` in `src/hooks/useReveal.ts` watches `#main-content`. Each `.reveal` element rises 32px and fades in the first time it scrolls into view. The hook marks it with a `data-revealed` attribute, not a class, because React rewrites `className` whenever a component changes its classes (for example an expanded card), which would hide it again. Anything already on screen when the page loads stays put. Elements added later, such as lazy-loaded sections or filtered lists, are picked up too. Use it on list cards, tax-rate tables, FAQ rows and notices. To stagger reveals, set `--reveal-d`, not `--d`: custom properties are inherited, so a parent `.enter`'s `--d` would delay every card inside it. Figures never count up.
- **Not on interactive output:** don't put `.reveal` on calculator results or on content inside an expanding panel. Those must appear immediately.
- **Reduced motion:** the global `prefers-reduced-motion` rule turns both off, and everything shows at once. Without JavaScript nothing is hidden, because `.reveal` only hides once `useReveal()` adds `.reveal-ready`.
- Use motion only for these two builds. Don't animate figures, results or form feedback.

## Components

### Layout and surfaces

| Class | Use |
| --- | --- |
| `ds-card` | Bordered white panel. `Card` renders it. |
| `ds-result` | paper-2 panel for computed figures |
| `ds-result-total` | Add to `ds-result` for the headline total or the recommended option |
| `ds-notice` + `ds-notice-navy` / `-warning` / `-success` | Left-ruled callout: info, warnings or disclaimers, positive notes |
| `ds-empty` | Empty search result |
| `ds-flag` + `ds-flag-navy` / `-success` / `-warning` | Small mono uppercase chip. `Badge` renders it. |
| `ds-table`, `ds-table-scroll` | Data tables: ink-ruled mono header, scrollable region with a label |
| `ds-choice` | Selectable tile (tax type picker). Set `aria-pressed`. |

### Actions

| Class / component | Use |
| --- | --- |
| `Button variant="primary"` → `ds-button ds-button-solid` | The one solid action per view |
| `Button variant="secondary"` → `ds-button-ghost` | Action beside the primary one |
| `Button variant="ghost"` → `ds-button-quiet` | Low-emphasis action |
| `Button variant="toggle"` → `ds-button-toggle` | Filter or segmented choice. Sets `aria-pressed`. |
| `ds-button-sm` / `ds-button-lg` | Sizes (`size="sm"` / `"lg"`) |
| `arrow-link` | Text link with an arrow, e.g. "Visit BIR website ↗" or "← Back" |

### Forms

| Class | Use |
| --- | --- |
| `ds-field` | Grid wrapper: label above the input, hint `<p>` below |
| `ds-input` | Input or select: 44px tall, 1px ink border, square |
| `ds-input-affix` | Wraps `ds-input` to show a `₱` or `$` prefix (`<span aria-hidden>`) |
| `ds-check` | Radio or checkbox row, 44px target. Group them in a `<fieldset>` with a `<legend className="ds-field-label">`. |
| `ds-field-error`, `aria-invalid` | Error text and the red border, the only place red appears |

### Figures

`ResultRow` / `DeductionRow` (`src/components/ui/ResultRow.tsx`) render label–amount pairs inside a `<dl>`. Pass `strong` for subtotals.

## Accessibility

- Every page has one `h1`, in the masthead. Heading levels go in order below it.
- The focus outline is 3px `ed-navy` with a 3px offset, set globally. It turns white inside `.on-navy`. Don't add `focus:ring-*`.
- Touch targets are at least 44px (`h-11` / `min-h-11`) for buttons, inputs, nav links and radio rows.
- Every input has a `<label htmlFor>`. Hints connect through `aria-describedby`.
- Disclosures (taxpayer categories, FAQs) put a `<button aria-expanded>` inside a heading.
- Results update inside `aria-live="polite"` regions. Filter counts are announced the same way.
- Decorative icons get `aria-hidden`.
- `prefers-reduced-motion` turns off animations and transitions.

## Content

- This site gives general information, not tax advice. Every page ends with the disclaimer as a `ds-notice-warning`.
- Write amounts with `Intl.NumberFormat('en-PH', { currency: 'PHP' })` and show them in `ds-figure`.
- Write form numbers in mono: "BIR Form 1701Q".
- Link to the official source (BIR, BOC) when stating a rule.

## Attribution

Token values and component styles are adapted from [bettergovph/bettergov](https://github.com/bettergovph/bettergov), MIT License, Copyright (c) 2025-2026 BetterGov.ph contributors. The license does not cover the BetterGov.ph name or logo.
