---
name: Clé de Lecture
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#434655'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#784b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#996100'
  on-tertiary-container: '#ffeedd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-phoneme:
    fontFamily: Lexend
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: 0.04em
  headline-lg:
    fontFamily: Lexend
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
  headline-lg-mobile:
    fontFamily: Lexend
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-xl:
    fontFamily: Lexend
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: 0.015em
  body-lg:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-lg:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Lexend
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 22px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-tablet: 1.5rem
  margin: 1.25rem
  margin-tablet: 2rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 1.75rem
  space-xl: 2.5rem
---

## Brand & Style

This design system is tailored for adult literacy learners and absolute beginners acquiring French. The core emotional goal is psychological safety, agency, and dignity. Adult learners facing illiteracy often encounter anxiety and frustration with standard text-heavy digital interfaces; this design counters that barrier by prioritizing clear visual hierarchy, non-verbal intuition, high-visibility tactile elements, and immediate positive feedback.

The aesthetic blends **Modern Accessible Tactile** with **High-Contrast Warmth**:
- **Dignified & Adult:** Avoids infantilizing juvenile visuals while retaining high approachability and warmth.
- **Multimodal by Default:** Every textual symbol is accompanied by an intuitive audio-visual cue (pictograms, phonetic guides, and high-visibility speaker interactions).
- **Physical Affordance:** Chunky surfaces, pill-shaped primary actions, deep border contrasts, and distinct press states recreate the reassuring tactile feedback of physical pushbuttons.

## Colors

The palette balances vibrant, encouraging signposts with rigorous WCAG AAA compliance against clean surfaces:

- **Primary (`#2563EB` - Cobalt Action):** Signals immediate engagement, primary navigation, audio playback, and key affirmative prompts.
- **Secondary (`#10B981` - Emerald Mastery):** Dedicated to celebration, validation, pronunciation accuracy, and success confirmations.
- **Tertiary (`#F59E0B` - Amber Focus):** Highlights active interaction zones, syllables undergoing practice, recording states, and immediate hints.
- **Error / Attention (`#F43F5E` - Rose Coral):** A warm, non-punitive corrective tone used for soft retries, gentle alerts, and incomplete steps.
- **Neutral Surface (`#F8FAFC` - Clean Off-White):** Provides an eye-soothing, glare-free canvas that preserves maximum contrast without the harshness of pure white.
- **Neutral Text & Outlines (`#0F172A` - Deep Slate):** Delivers ultra-crisp edge definition for typography, high-contrast borders (minimum 2px), and clear icons.

## Typography

Typography relies exclusively on **Lexend**, a typeface specifically engineered through reading-rate research to reduce visual crowding and enhance character recognition.

- **Expanded Spacing & Distinct Graphemes:** Letter-spacing is intentionally relaxed across phoneme cards and body levels to prevent character confusion (e.g., distinguishing *b* vs. *d*, *p* vs. *q*).
- **Phonetic & Syllabic Scale (`display-phoneme`):** Massive 56px glyphs are reserved for isolating vowel sounds, consonants, and grapheme clusters during phonics exercises.
- **Accessibility Hierarchy:** Type is never smaller than 16px. All critical instructions pair text with non-verbal iconography to ensure learners are never stranded by unread words.

## Layout & Spacing

Layouts follow a single-column, bottom-weighted structural flow on mobile devices, ensuring all high-frequency interactions stay within easy thumb reach:

- **Touch Target Assurance:** Every clickable element maintains an absolute minimum bounding area of 56px × 56px, with 64px preferred for primary phoneme tiles and audio toggles.
- **Rhythm & Isolation:** Spacing between consecutive options uses `space-md` (20px) to prevent accidental taps by users with varying motor confidence or tremor.
- **Margins & Safe Zones:** Canvas boundaries feature a generous `margin` (20px) to prevent screen-edge clipping and isolate learning content cleanly from device bezels.

## Elevation & Depth

To provide intuitive mental models for non-readers, this design system avoids complex ambient blurring or low-contrast shadows in favor of **tactile push surfaces**:

- **Physical Press Offsets:** Interactive elements (buttons, selectable syllable tiles) use a solid, hard-offset bottom shadow (e.g., `0px 4px 0px #1D4ED8` beneath `#2563EB`). On tap or press, the component translates down 3px with the shadow collapsing to 1px, providing unmistakable mechanical feedback.
- **High-Contrast Structural Borders:** Cards and containers use 2px solid `#E2E8F0` borders on inactive surfaces, upgrading to 3px solid `#2563EB` or `#10B981` upon selection.
- **Layering Overlays:** Modals and bottom sheets float over a `#0F172A` backdrop dimmed to 60% opacity, completely blocking secondary visual noise to keep focus strictly on the task at hand.

## Shapes

The system implements fully pill-shaped and high-radius geometries (`roundedness: 3`):

- **Pill Primary Actions (`rounded-full` / `3rem`):** Buttons, audio badges, and recording triggers feature continuous rounded geometry, making them instantly identifiable as clickable affordances.
- **Soft Touch Tiles (`rounded-3xl` / `1.5rem` to `2rem`):** Flashcards, pictorial question cards, and syllable blocks utilize generous 24px-32px rounded corners to communicate comfort and friendliness.
- **Visual Enclosures:** Sub-elements such as microphone pulses and speaker status rings adopt perfect circles to reinforce universal non-verbal semiotics.

## Components

### Buttons & Interactive Controls
- **Primary Action (Play / Verify):** Minimum 60px height, full width or oversized pill. Primary cobalt background (`#2563EB`) with a crisp `#0F172A` or `#1D4ED8` 4px bottom shelf shadow. Accompanied by prominent 28px icons (checkmark, arrow).
- **Audio Speaker Button:** Circular (64px × 64px) or pill container featuring a bold high-contrast speaker glyph. Tap triggers a subtle ripple pulse and instant high-fidelity native pronunciation playback.
- **Voice Input (Microphone Action):** 72px circular floating or bottom-docked button with active amber (`#F59E0B`) state during active listening, featuring concentric visual wave indicators for real-time volume detection.

### Phonics & Syllable Cards
- **Touchable Syllable Chips:** Chunky interactive blocks displaying clear Lexend glyphs with an adjacent speaker mini-icon. Surface rests on `#FFFFFF` with a 2px `#CBD5E1` outline, shifting to `#2563EB` text and a 3px cobalt border when selected.
- **Pictogram Match Cards:** Combined vertical cards featuring an unambiguous, high-contrast illustration on top and oversized syllabic text below.

### Visual Lists & Navigation
- **Step-by-Step Lesson Pathway:** A vertical winding trail of distinct oversized circular nodes (64px) denoting progression. Completed lessons display an emerald checkmark (`#10B981`); current lessons display an animated pulsating amber ring; locked modules appear in muted slate with a clean padlock graphic.
- **Bottom Navigation:** Fixed high-contrast navigation bar with 4 maximum destinations, featuring text labels paired with chunky filled pictograms. Active items display a cobalt accent pill.

### Form Inputs & Selection
- **Pictorial Radio / Choice Cards:** Full cards act as selection targets (minimum 72px vertical height). Selected cards animate with an emerald border and a bold top-right check badge.
- **Assisted Input Fields:** Text input is augmented with continuous voice-to-text dictation and real-time syllabic visual breakdowns.