---
version: "alpha"
name: "PropGem Dark Luxury"
description: "Visual identity and design token specification for the PropGem real estate investment and financial analytics platform."
colors:
  primary: "#38BDF8"
  primary-muted: "rgba(56, 189, 248, 0.15)"
  secondary: "#F59E0B"
  secondary-muted: "rgba(245, 158, 11, 0.15)"
  tertiary: "#10B981"
  tertiary-muted: "rgba(16, 185, 129, 0.15)"
  neutral-bg: "#09090B"
  surface-card: "#18181B"
  surface-card-navy: "#131D2F"
  surface-container: "#09090B"
  border-subtle: "#27272A"
  border-strong: "#3F3F46"
  text-primary: "#FAFAFA"
  text-secondary: "#D4D4D8"
  text-muted: "#A1A1AA"
  text-dim: "#71717A"
  text-disabled: "#52525B"
  gold-equity: "#FBBF24"
  emerald-positive: "#34D399"
  rose-negative: "#F87171"
  rose-pmi: "#F43F5E"
  indigo-insurance: "#818CF8"
  purple-hoa: "#A78BFA"
  blue-debt: "#3B82F6"
typography:
  headline-display:
    fontFamily: System
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: System
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-md:
    fontFamily: System
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: System
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.3
  kpi-metric-xl:
    fontFamily: System
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: -0.02em
  kpi-metric-lg:
    fontFamily: System
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: -0.01em
  kpi-metric-md:
    fontFamily: System
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.25
  body-lg:
    fontFamily: System
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  body-md:
    fontFamily: System
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  body-sm:
    fontFamily: System
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  label-lg:
    fontFamily: System
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
  label-md:
    fontFamily: System
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.02em
  label-caps:
    fontFamily: System
    fontSize: 10px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.05em
  table-header:
    fontFamily: System
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.2
  table-cell:
    fontFamily: System
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
spacing:
  2xs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  4xl: 48px
rounded:
  none: 0px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
  2xl: 14px
  3xl: 16px
  full: 9999px
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.xl}"
    height: "52px"
    padding: "{spacing.lg}"
  button-secondary:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    height: "46px"
    padding: "{spacing.md}"
  button-accent:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.lg}"
    height: "46px"
    padding: "{spacing.md}"
  button-success:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.lg}"
    height: "46px"
    padding: "{spacing.md}"
  card-standard:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.3xl}"
    padding: "{spacing.lg}"
  card-metric:
    backgroundColor: "{colors.surface-card-navy}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.md}"
  input-field:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: "46px"
    padding: "{spacing.md}"
  badge-equity:
    backgroundColor: "{colors.gold-equity}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-positive:
    backgroundColor: "{colors.emerald-positive}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  banner-alert:
    backgroundColor: "{colors.rose-negative}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  badge-pmi:
    backgroundColor: "{colors.rose-pmi}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-insurance:
    backgroundColor: "{colors.indigo-insurance}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-hoa:
    backgroundColor: "{colors.purple-hoa}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-debt:
    backgroundColor: "{colors.blue-debt}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  table-container:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.xl}"
    padding: "{spacing.md}"
  description-block:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
---

## Overview

**PropGem** is a mobile-first real estate wealth intelligence and investment calculation suite. The design philosophy unites **Fintech Precision Engineering** with **Dark Luxury Aesthetics**. 

The interface reflects the authority of an institutional private equity terminal combined with the accessibility of a modern consumer finance app. The core canvas is built upon deep obsidian blacks (`#09090B`) and elevated charcoal zinc surfaces (`#18181B`), punctuated by jewel-toned accents:

- **Electric Sky Blue (`#38BDF8`)**: Drives active navigation, interactive sliders, and primary calculation triggers.
- **Investment Amber Gold (`#F59E0B` / `#FBBF24`)**: Signals positive equity, portfolio net worth, and primary commitments (e.g., Save Asset).
- **Emerald Mint (`#10B981` / `#34D399`)**: Represents tenant cash flow yield, positive ROI, and rental asset tags.
- **High-Density Data Clarity**: Strict visual hierarchy where big numerical values communicate financial truths instantly, followed by secondary context and micro-labels.

## Colors

PropGem utilizes a high-contrast dark palette engineered for readability under diverse lighting conditions while preserving battery efficiency on OLED displays.

### Core Canvas & Surfaces
- **Base Canvas (`neutral-bg`: `#09090B`)**: The deep black foundation for screens, root headers, and tab navigation.
- **Card Surface (`surface-card`: `#18181B`)**: Elevated slate-zinc surface used for primary cards, collapsible sections, and modals.
- **Metric Surface (`surface-card-navy`: `#131D2F`)**: Deep navy-slate tint used exclusively for financial KPI summary cards, distinguishing computed statistics from input forms.
- **Sunken Grid Container (`surface-container`: `#09090B`)**: High-contrast recessed surface nested within cards for multi-column stat grids and data tables.

### Borders & Separators
- **Subtle Border (`border-subtle`: `#27272A`)**: Standard 1px boundary separating cards, table rows, and tab bars.
- **Strong Border (`border-strong`: `#3F3F46`)**: High-visibility border for text inputs, active selections, and interactive step buttons.

### Typography Colors
- **Primary Text (`text-primary`: `#FAFAFA`)**: High-contrast white for headers, card titles, and prominent figures.
- **Secondary Text (`text-secondary`: `#D4D4D8`)**: Form labels and primary descriptions.
- **Muted Text (`text-muted`: `#A1A1AA`)**: Body explanations, secondary table cells, and tenant descriptions.
- **Dim Text (`text-dim`: `#71717A`)**: Inactive tab icons, metadata timestamps, and table headers.
- **Disabled Text (`text-disabled`: `#52525B`)**: Inactive borders and disabled indicators.

### Domain & Semantic Data Colors
- **Net Equity Gold (`gold-equity`: `#FBBF24`)**: Net real estate equity and high-value milestones.
- **Positive Yield / Rental (`emerald-positive`: `#34D399`)**: Cash flow surpluses, rental badges, and equity growth milestones.
- **Negative Cash Flow / Alert (`rose-negative`: `#F87171`)**: Deficit cash flows, warning alerts, and debt liability indicators.
- **Outflow Breakdown Palette**:
  - *Principal & Interest*: `#38BDF8` (Sky Blue)
  - *Property Tax*: `#F59E0B` (Amber)
  - *Home Insurance*: `#818CF8` (Indigo)
  - *HOA Dues*: `#A78BFA` (Purple)
  - *Private Mortgage Insurance (PMI)*: `#F43F5E` (Rose)
  - *Loan Debt Share*: `#3B82F6` (Royal Blue)

## Typography

Typography establishes an institutional, data-driven rhythm. Numbers and financial metrics must always be legible at a glance.

- **Font Family**: Platform-native sans-serif (`System` — San Francisco on iOS, Roboto on Android, Inter on Web).
- **Tabular Figures**: All currency figures and tabular statistics utilize monospace numerical formatting (`fontVariant: ['tabular-nums']`) to eliminate jitter during slider updates and real-time calculation changes.
- **Visual Hierarchy**:
  - **Displays & Headlines (`headline-display` to `headline-sm`)**: Bold weights (700-800) with slight negative letter spacing (-0.01em to -0.02em) for high-impact screen titles.
  - **KPI Numbers (`kpi-metric-xl` to `kpi-metric-md`)**: Heavy weights (700-800) for hero financial metrics (e.g. `$1,250,000` Net Equity).
  - **Body Text (`body-lg` to `body-sm`)**: Regular weight (400) with 1.4 to 1.45 line-height for clean readability.
  - **Labels & Micro-data (`label-caps`, `label-md`)**: Uppercase with letter spacing (0.02em to 0.05em) and bold styling (600-700) for uppercase badge headers (e.g., `LIVE IN`, `RENTAL`, `PORTFOLIO SUMMARY`).

## Layout

PropGem adheres to a 4px/8px progressive spacing grid with rigid containment principles.

- **Base Rhythm**: 4px micro-increments (`xs: 4px`, `sm: 8px`, `md: 12px`, `lg: 16px`, `xl: 20px`, `2xl: 24px`, `3xl: 32px`).
- **Screen Padding**: Standard screen content is padded horizontally by 16px (`lg`), with scroll containers extending to device edges.
- **Safe Area Defensiveness**: Root screen layouts dynamically adapt to device notches, Dynamic Islands, and Android navigation bars using `useSafeInsets` (62px + bottom inset on mobile, 70px on web).
- **Containment Model**: Every financial domain (Mortgage Details, Tax & Insurance, Milestones, Amortization Schedule) is encased within a self-contained card container (`#18181B`) with 16-18px internal padding.

## Elevation & Depth

PropGem avoids heavy drop shadows in favor of **Tonal Layering** and **Precision Border Strokes**:

- **Layer 0 (Base Canvas)**: `#09090B` background.
- **Layer 1 (Cards & Groups)**: `#18181B` surface with a 1px `#27272A` border.
- **Layer 2 (Recessed Containers & Tables)**: `#09090B` inset with a 1px `#27272A` border.
- **Layer 3 (Modals & Overlays)**: Full-screen or bottom-sheet overlays backed by semi-transparent obsidian scrim (`rgba(0, 0, 0, 0.75)` to `rgba(9, 9, 11, 0.95)`).
- **Glow & Highlight Accents**: Subtle translucent border glows (e.g. `rgba(234, 179, 8, 0.4)` for highlighted KPI cards or `rgba(56, 189, 248, 0.2)` for active inputs).

## Shapes

Shapes communicate engineered precision with rounded corners calibrated by component scale:

- **Micro-Badges & Chips (`sm` / `md`: 6px - 8px)**: Compact status chips (`LIVE IN`, `RENTAL`, `Asset Count`).
- **Inputs & Stepper Buttons (`md` / `lg`: 8px - 10px)**: Crisp, ergonomic controls designed to exceed 44x44dp touch targets (46dp standard height).
- **Cards & Data Tables (`xl` / `3xl`: 12px - 16px)**: Enclosing surfaces that frame dense financial information.
- **Pills & Circular Indicators (`full`: 9999px)**: Status dots, slider thumbs, and rounded segment bars.

## Components

### 1. MetricCard & Portfolio KPI Summary
- **Grid Layout**: 2-column responsive flex grid.
- **Colors**: `#131D2F` slate-navy surface with 14px border radius.
- **Elements**: Uppercase category label (10px, bold), oversized formatted currency figure (22-28px, 800 weight), and contextual sub-label.
- **Highlight State**: Translucent gold border (`rgba(234, 179, 8, 0.4)`).

### 2. SliderInput & Stepper Controls
- **Dual-Input Mode**: Combined native continuous slider (`@react-native-community/slider`) with synchronous numeric text input.
- **Stepper Buttons**: Increment (`+`) and decrement (`-`) buttons with integrated tactile feedback (`triggerLightImpact`).
- **Color Accent**: Active slider track and thumb tinted in Electric Sky Blue (`#38BDF8`).

### 3. Stacked Outflow Bar & Financial Visualizations
- **Horizontal Segmented Bar**: Multi-color bar dividing monthly mortgage payment into Principal & Interest (`#38BDF8`), Property Tax (`#F59E0B`), Insurance (`#818CF8`), HOA (`#A78BFA`), and PMI (`#F43F5E`).
- **Donut Chart**: High-contrast dual-arc representation showing Equity share (`#EAB308`) versus Debt burden (`#3B82F6`).

### 4. PropertyCard & Asset List
- **Header**: Property title, street address, and status badge (`LIVE IN` in Sky Blue, `RENTAL` in Emerald Green).
- **2x2 Valuation Grid**: Sunken `#09090B` container with Market Value, Loan Balance, Equity Net, and Equity Percentage.
- **Cash Flow Banner**: Horizontal strip highlighting Net Monthly Cash Flow with green/rose conditional styling.

### 5. Primary Action Buttons
- **Primary CTA (`button-primary`)**: 52px height, 12px radius, solid Amber Gold (`#F59E0B`) with black bold text (`#09090B`).
- **Disabled CTA**: 50% opacity reduction (`opacity: 0.5`) while preserving layout structure.

### 6. Tab Navigation
- **Height**: 62px + bottom safe-area on mobile, 70px on desktop web.
- **Style**: Solid `#09090B` background with 1px `#27272A` top border. Active icon/label: `#38BDF8`; inactive: `#71717A`.

## Do's and Don'ts

### Do's
- **Do** format all currency and percentages with defensive number coercion (`Number(val) || 0`) and standard formatters to avoid `NaN` crashes.
- **Do** preserve the `#09090B` canvas and `#18181B` card surface hierarchy without introducing light mode or arbitrary grey backgrounds.
- **Do** use `#F59E0B` (Amber Gold) for net wealth, equity gains, and primary save buttons.
- **Do** use `#38BDF8` (Sky Blue) for interactive controls, active tabs, and primary calculation sliders.
- **Do** trigger haptic feedback on interactive sliders (`triggerSelectionHaptic`) and form actions (`triggerSuccessHaptic`).
- **Do** maintain a minimum touch target size of 44x44 dp (minHeight: 46dp for inputs and buttons).

### Don'ts
- **Don't** use generic unbranded blues, reds, or neon colors. Adhere strictly to the defined token palette.
- **Don't** allow currency figures to wrap or render with inconsistent decimal places.
- **Don't** apply harsh solid drop shadows; rely on tonal depth and `#27272A` border strokes.
- **Don't** hardcode safe-area padding; always consume `useSafeInsets`.
- **Don't** omit uppercase badge styling for financial tags (`LIVE IN`, `RENTAL`, `PORTFOLIO SUMMARY`).
