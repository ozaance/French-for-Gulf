# French for Gulf: Home page handoff (for Claude Code)

Scope: **home page only**, desktop and mobile. English first; French and Arabic (RTL) planned.
Source of truth for look and behaviour: the Design canvas prototype (boards "Home — Desktop", "Home — Mobile", "Design system", "Handoff specs"). Direction: **French Elegance**.

## Pack contents
- `tokens/design-tokens.json`, `tokens/tokens.css`: colours, type, spacing, radii, shadows, motion, breakpoints.
- `reference/home.css`: full prototype stylesheet. Production-ready starting point.
- `reference/home.template.html`: prototype markup and state logic (structure, ARIA, behaviour reference).
- `assets/`: logo as SVG (`logo-white.svg`, `logo-plum.svg`, `logo-ink.svg`, vectorised from the supplied logo) and PNG (white, Plum), AI-generated photos (`*.ai-generated.jpg`, Higgsfield, 15 Dec 2026), `eiffel-line-art.svg`, `laurel-badge.svg`.

## Brand
- Colours (only these): Ink `#1f1827`, Plum `#3a2e49`, Mauve `#6e6479`, Mist `#f5f3f7`, Lilac `#cfc6da`. White only as translucent card surface.
- Fonts: Cormorant Garamond (titles, prices, italic accents and promises), Jost (text, UI).
- Mauve text only on Mist/white (5.1:1). Never on Ink (3.1) or Lilac (3.4).
- Logo: supplied wordmark, white on dark, Plum or Ink on light. The SVGs here are a faithful vectorisation of the supplied 598 px JPG (the small tagline is slightly rounded); the PNGs were extracted from the same JPG. Use the client's original SVG when available. Prefer the SVGs in the build.

## Page anatomy (anchors)
1. Navigation: logo, Home, Programs `#programs`, Exam Prep `#exams`, About `#about`, Contact `#contact`, language selector, "Book a Trial Lesson".
2. Hero: "Learn French with *confidence*", lead, two buttons, "Online via Zoom or Google Meet".
3. Programs `#programs`: Kickstart €290 (4 weeks, 4 one-hour lessons); 12-Week Challenge (recommended) €790 or 2 × €395 (12 weeks, 12 lessons); Challenge Duo €590 per person (12 weeks, 12 lessons, 2 friends or siblings). Daily challenges included in all. Per lesson ≈ €73 / €66 / €49.
4. Guarantee `#guarantee` (12-week plans): "Attend every lesson and complete 90% of the challenges. If you can't hold the conversation at week 12, you get 2 extra weeks of coaching free."
5. Exam preparation `#exams`: DELF (A1 to B2, including school and junior) 30 min €56, 1 h €97, 10 × 30 min €505, 10 × 1 h €875. DALF (C1, C2) and TCF/TEF: €64, €110, €575, €990. Footnote: rates cover preparation only; registration fees are paid separately at the exam centre.
6. How it works `#how`: Choose your program, Book your lesson, Start speaking French.
7. Approach `#about`: photo, paragraph, four pillars (1:1 lessons, daily challenges, a clear goal, beyond conversation).
8. Final call to action `#contact`: "Ready to speak French with confidence?"
9. Footer: logo, links, Instagram icon, copyright.
Overlays: BookingDialog, Toast.

## Content rules (do not break)
- No invented testimonials, statistics, qualifications or guarantees. The mockup's two learner quotes are intentionally **not** on the page.
- No trial-lesson price. The button reads "Book a Trial Lesson" only.
- Guarantee wording is exactly the brief's.
- Per-lesson prices are the brief's rounded figures, shown with ≈.
- Photos are AI-generated (`data-provisional="ai-generated"`), hero upscaled to 4096 × 2764 and approach photo to 3200 × 2160 (Higgsfield upscale); the three program strips are 1032 × 1536 (enlarged from 688 × 1024). Confirm the choice and usage terms with the client, or replace with licensed or commissioned photography before launch.
- Kickstart promise read as "Learn your first words in French" (PDF cell is cut off): confirm.

## Interactions
- Language selector: EN / Français / العربية. Arabic sets `dir="rtl"` (layout mirrors). Production: routes `/en`, `/fr`, `/ar`.
- ≤ 900 px: hamburger opens a full-width menu.
- 12-Week card: "Pay in full" ↔ "2 payments" swaps €790 / 2 × €395 (interface only, no checkout).
- Exam cards: "Packs of 10 sessions" disclosure (450 ms height transition), independent per card.
- Any "Book a Trial Lesson" button or program arrow opens BookingDialog (name, email, program chips preselected, preferred times). Escape, cross or backdrop closes. Submit shows a thank-you state. Nothing is sent. Booking method (calendar, WhatsApp, email) is undecided: keep it behind one function.
- Hover: buttons lift 2 px and nudge arrows 4 px; cards lift 4–6 px with deeper shadow; photos zoom slowly; nav links get a centred underline.
- Load: hero text rises with 150 ms stagger; hero photo settles 109% → 100%; Eiffel line art draws itself. All motion off under `prefers-reduced-motion`.

## Responsive
- > 1100: three program and exam columns. ≤ 1100: cards stack in one column (max 680). ≤ 900: menu, stacked hero (photo on top, fading into text). ≤ 640: 22 px gutters, vertical steps, one-column pillars.
- Container 1280 px with 48 px gutters; section rhythm 104 px (72 on phones).

## RTL and translation
- Logical CSS properties only (`padding-inline`, `inset-inline-*`, `border-inline-*`, `text-align: start`).
- Arrows and hero fade mirror via `--fx` / `--nx`.
- Put all strings in message files; set `lang` and `dir` per locale; hreflang; allow ~30% longer text.
- Arabic fonts: e.g. Noto Naskh Arabic (titles), IBM Plex Sans Arabic or Noto Sans Arabic (text). No italics in Arabic.

## Accessibility
- In place: skip link, landmarks, h1 → h2 → h3, real buttons and links, `aria-pressed` / `aria-expanded`, visible focus (2 px Ink, Lilac on dark), 44 px targets, AA contrast, alt text, reduced-motion.
- To build: dialog focus trap and focus return, scroll lock, inline validation with `aria-describedby`, language-change announcement, automated and screen-reader audit.

## Suggested build
Next.js (App Router, TypeScript) on Vercel; CSS variables from `tokens.css` (Tailwind optional, fed by the same tokens); next-intl with `en`, `fr`, `ar`. Components: Nav, LanguageSelector, Hero, ProgramCard, PaymentToggle, GuaranteeBand, ExamCard, LaurelBadge, Step, Pillar, CtaBand, Footer, BookingDialog, Toast. Program and exam data in a typed data file. No backend, database or payment at this stage.

## Open items for the client
Trial lesson price and booking method · Kickstart promise wording · Instagram URL · original SVG/PNG logo · photography · real testimonials · contact details and legal pages · FR and AR copy · pages after the home page.
