# NodeX Systems — 50-Phase shadcn/ui, Aceternity UI & Motion Upgrade Plan
**Project:** `C:\Users\Acer\Desktop\DSA\nodex-site`  
**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui (Radix) · Aceternity UI · Framer Motion (`framer-motion`)  
**Brand Tokens:** `#222222` (Black) · `#E03A2F` (Red) · `#FAD200` (Yellow) · `#0099D6` (Blue)

---

## STAGE 1 — FOUNDATION: SHADCN/UI & MOTION CONFIG (Phases 1–10)

1. **Phase 1 — Install shadcn/ui CLI & Radix Primitives:** Initialize `components.json` for Tailwind v4 + New York style and install `@radix-ui/react-dialog`, `@radix-ui/react-tabs`, `@radix-ui/react-accordion`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `class-variance-authority`, and `sonner`.
2. **Phase 2 — Global `<MotionConfig reducedMotion="user">`:** Wrap `app/layout.tsx` in Framer Motion's `MotionConfig` so OS reduced-motion preferences are automatically respected across every page.
3. **Phase 3 — Core shadcn `Button` & `Badge`:** Add `components/ui/button.tsx` and `components/ui/badge.tsx` with NodeX variants (`brandBlack`, `brandRed`, `brandYellow`, `outline`, `ghost`).
4. **Phase 4 — shadcn `Card` & `Separator`:** Add `components/ui/card.tsx` and `components/ui/separator.tsx` and refactor `ColorCard.tsx` to compose shadcn `Card` primitives.
5. **Phase 5 — shadcn `Dialog` & `Sheet`:** Add `components/ui/dialog.tsx` and `components/ui/sheet.tsx` for accessible focus-trapped modals and mobile navigation drawers.
6. **Phase 6 — shadcn `Input`, `Textarea`, `Select` & `Checkbox`:** Standardize all form controls across `QuoteModalProvider`, `QuickHireForm`, `EstimateProject`, `Careers`, and `AdminLogin`.
7. **Phase 7 — shadcn `Tabs` & `Accordion`:** Add accessible keyboard-navigable Radix `Tabs` and `Accordion` primitives.
8. **Phase 8 — `Sonner` Toast Notifications:** Mount `<Toaster />` in `app/layout.tsx` to deliver crisp non-blocking feedback on lead submissions, newsletter signups, and Admin status updates.
9. **Phase 9 — `Tooltip` & `Table`:** Add `components/ui/tooltip.tsx` and `components/ui/table.tsx` for the Tech Stack grid and Admin Console.
10. **Phase 10 — Motion Presets (`lib/motion.ts`):** Define reusable spring configs (`snappySpring`, `gentleEase`, `staggerContainer`, `fadeUpItem`) so transitions feel consistent across the entire site.

---

## STAGE 2 — ACETERNITY UI PRIMITIVES (Phases 11–20)

11. **Phase 11 — Aceternity `Spotlight`:** Build `components/aceternity/Spotlight.tsx` for subtle radial mouse-follow / ambient light accents on dark `#222222` hero & CTA banners.
12. **Phase 12 — Aceternity `MovingBorder`:** Build `components/aceternity/MovingBorder.tsx` to upgrade the `"Estimate Your Project"` CTA button with a GPU-accelerated conic gradient border.
13. **Phase 13 — Aceternity `TextGenerateEffect`:** Build `components/aceternity/TextGenerateEffect.tsx` for crisp word-by-word reveal on Hero and Inner Page H1 headlines.
14. **Phase 14 — Aceternity `BackgroundBeams` / `GridPattern`:** Build `components/aceternity/GridBeams.tsx` for dark section headers (`/services/[slug]`, `/industries/[slug]`, `/about`).
15. **Phase 15 — Aceternity `CardHoverEffect`:** Build `components/aceternity/HoverEffect.tsx` with shared `layoutId` spring highlight sliding behind hovered cards.
16. **Phase 16 — Aceternity `BentoGrid`:** Build `components/aceternity/BentoGrid.tsx` for asymmetric feature showcases in *Why Choose Us* and *Case Studies*.
17. **Phase 17 — Aceternity `InfiniteMovingCards`:** Build `components/aceternity/InfiniteMovingCards.tsx` for smooth GPU-accelerated Tech Stack & Client Marquee rows.
18. **Phase 18 — Aceternity `3DCard` (Tilt Perspective):** Build `components/aceternity/Card3D.tsx` for interactive tilt on Case Study mockups and Solution cards.
19. **Phase 19 — Aceternity `Timeline`:** Build `components/aceternity/Timeline.tsx` with scroll-linked vertical progress line (`useScroll` + `useTransform`) for the 5-step delivery process and `/about` journey.
20. **Phase 20 — Aceternity `FloatingDock` / `ScrollProgress`:** Add a top `1.5px` scroll progress indicator bar (`useScroll` + `useSpring`) under the sticky Header.

---

## STAGE 3 — GLOBAL NAVIGATION & SHELL UPGRADES (Phases 21–26)

21. **Phase 21 — `Header.tsx` Mega Menu Spring Transitions:** Upgrade dropdowns with Framer Motion spring height/opacity transitions and `layoutId` active underline on the 7 nav links.
22. **Phase 22 — `Header.tsx` `MovingBorder` CTA:** Replace static CSS `.btn-rainbow-border` with Aceternity `MovingBorder` button.
23. **Phase 23 — `MobileNav` via shadcn `Sheet`:** Replace custom mobile drawer with accessible Radix `Sheet` + staggered link reveals.
24. **Phase 24 — `QuoteModalProvider.tsx` via shadcn `Dialog`:** Migrate Quote Modal to Radix `Dialog` with `Sonner` toast confirmation and smooth spring scale.
25. **Phase 25 — `FloatingWidgets.tsx` Motion Polish:** Add spring pop-in for Scroll-to-Top, interactive hover tooltip on `"Request A Quote"` tab, and animated chat drawer.
26. **Phase 26 — `AlertBar.tsx` & `CookieBanner.tsx` AnimatePresence:** Add smooth collapse/slide exit transitions when dismissed.

---

## STAGE 4 — HOME PAGE H1–H15 UPGRADES (Phases 27–38)

27. **Phase 27 — H1 `HeroSection.tsx`:** Add `Spotlight` + `TextGenerateEffect` on H1 + `useScroll` subtle parallax on `/assets/new/digital-innovation-at-work.png` and floating `PackIcon` cards.
28. **Phase 28 — H3 `DeliverSection.tsx`:** Add `HoverEffect` (`layoutId`) across the 4 service rows + subtle 3D tilt on `/assets/new/modern-teamwork-and-digital-analytics.png`.
29. **Phase 29 — H4 `MilestonesSection.tsx`:** Combine count-up numbers with `BentoGrid` styling and scroll-linked reveal on `/assets/new/modern-workspace-growth-journey.png`.
30. **Phase 30 — H5 `IndustriesSection.tsx`:** Upgrade the 12 industry pill tabs with Framer Motion `layoutId="industry-pill"` sliding indicator + smooth `AnimatePresence` cross-fade on the dark phone mockup panel.
31. **Phase 31 — H6 & H7 `WhyChooseUsSection.tsx`:** Apply `BentoGrid` / `HoverEffect` to the 4 reason cards + interactive hover lift on the About Us folded-corner card.
32. **Phase 32 — H8 `TechStackSection.tsx`:** Add dual-row `InfiniteMovingCards` marquee (pause on hover) alongside a toggleable full-grid view with shadcn `Tooltip` labels.
33. **Phase 33 — H9 `EstimateBannerSection.tsx`:** Add `Spotlight` + `MovingBorder` CTA button + subtle float on `/assets/new/project-estimate-desk-setup.png`.
34. **Phase 34 — H10 `SuccessStoriesSection.tsx`:** Upgrade the 3 Case Study cards with Aceternity `Card3D` perspective tilt and animated metric pills.
35. **Phase 35 — H11 `LatestProjectsSection.tsx`:** Add `HoverEffect` spotlight border on the 3 dark project cards + `GridBeams` background.
36. **Phase 36 — H12 `TestimonialsSection.tsx`:** Add pulsing radar rings around the active avatar pin on `world_dot_map_coral.png` + spring card swap.
37. **Phase 37 — H13 & H14 `CertificationsSection.tsx` + `JournalSection.tsx`:** Staggered reveal + image zoom + `HoverEffect` on blog cards.
38. **Phase 38 — H15 `FaqsSection.tsx`:** Migrate FAQ accordion to shadcn/Radix `Accordion` with smooth CSS/Motion height expansion and keyboard arrow navigation.

---

## STAGE 5 — INNER PAGES, FORMS, ADMIN & QA (Phases 39–50)

39. **Phase 39 — Route Page Transitions (`app/template.tsx`):** Add subtle `180ms` fade-and-rise transition on route navigation without blocking SSR.
40. **Phase 40 — `/services` & `/services/[slug]`:** Upgrade dark hero with `GridBeams` + `Timeline` component for the 5-step Agile delivery process + `HoverEffect` on the 6 feature cards.
41. **Phase 41 — `/hire-developers` & `/hire-developers/[slug]`:** Upgrade `QuickHireForm` with shadcn inputs/toasts and `HoverEffect` on role cards.
42. **Phase 42 — `/industries` & `/industries/[slug]`:** Add `Card3D` on industry cards and staggered entrance on the 8 capability bullets.
43. **Phase 43 — `/solutions` & `/solutions/[slug]`:** Add `Spotlight` hero + `Card3D` on QR Verification, Admission Kiosk, and AI Interview Assistant.
44. **Phase 44 — `/case-studies` & `/case-studies/[slug]`:** Add animated result stat counters + `Timeline` for Challenge → Architecture → Outcome.
45. **Phase 45 — `/portfolio`:** Add Framer Motion `layout` shared-element filtering so category chips smoothly animate cards into place.
46. **Phase 46 — `/estimate-project` Wizard:** Upgrade the 4-step wizard with `AnimatePresence` directional step slides (`x: ±24`), shadcn progress bar, and `Sonner` toast + redirect to `/thank-you`.
47. **Phase 47 — `/about` & `/careers`:** Add `Timeline` for NodeX's engineering journey on `/about` and shadcn file/input polish on `/careers`.
48. **Phase 48 — `/admin` Operations Console:** Upgrade `/admin` with shadcn `Table`, `Tabs`, `Badge`, `Select`, and `Sonner` toast notifications on lead status changes.
49. **Phase 49 — 60 FPS GPU & Reduced-Motion Audit:** Ensure all animations only animate `transform` and `opacity` (never layout properties), and verify `prefers-reduced-motion` disables continuous loops.
50. **Phase 50 — Final Build, Lint & Browser Verification:** Run `npm run lint`, `npm run build`, verify zero hydration mismatches, and restart `http://localhost:3000`.
