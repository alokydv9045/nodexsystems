# NodeX Systems — 50-Phase Asset Pack Integration Plan
**Project:** `C:\Users\Acer\Desktop\DSA\nodex-site`  
**Asset Pack Source:** `/public/assets/pack/` (1,566 files) & `/public/assets/new/` (5 hero/section illustrations)  
**Goal:** Replace generic/text-only placeholders across every page, component, mega menu, card, and banner with the exact themed illustrations, icons, avatars, blog covers, backgrounds, and decorative shapes from your asset pack.

---

## Asset Pack Inventory Summary
| Folder | Count | Contents |
|---|---|---|
| `public/assets/new/` | 5 | `digital-innovation-at-work.png`, `modern-teamwork-and-digital-analytics.png`, `modern-workspace-growth-journey.png`, `glowing-shield-of-tech-benefits.png`, `project-estimate-desk-setup.png` |
| `public/assets/pack/home_sections/` | 66 | `hero_background_*`, `industries_panel_*`, `estimate_cta_banner_*`, `footer_background_*`, `world_dot_map_*`, `world_dot_map_dark_*`, `section_illustration_1..4_*` (6 themes: `coral`, `forest`, `ocean`, `slate`, `sunset`, `violet`) |
| `public/assets/pack/pages/` | 132 | `company/`, `hire/`, `home/`, `industry/`, `resources/`, `services/`, `solution/`, `utility/` (`*_hero.png`, `*_banner.png`, `*_card.png`) |
| `public/assets/pack/icons/` | 1,287 | `coral/`, `forest/`, `ocean/`, `slate/`, `sunset/`, `violet/` (`dark/`, `solid/`, `tile/`) + `ui/` |
| `public/assets/pack/avatars/` | 10 | `avatar_01.png` – `avatar_10.png` |
| `public/assets/pack/blog_posts/` | 12 | `post_01.png` – `post_12.png` |
| `public/assets/pack/shapes/` | 36 | `blob_*_1..3.png`, `circle_*.png`, `dotgrid_*.png`, `squiggle_*.png` |
| `public/assets/pack/placeholders/` | 18 | `logo_mark_placeholder_*`, `logo_wordmark_placeholder_*`, etc. |

---

## STAGE 1 — THEME & ASSET REGISTRY (Phases 1–5)

1. **Phase 1 — Pick Primary Pack Theme (`coral` = `#E03A2F` + `#222222`):** Standardize on `coral` as the primary NodeX red-matched theme, with `ocean` (blue) and `sunset` (yellow/amber) as secondary card accents.
2. **Phase 2 — Central Asset Manifest (`lib/assets.ts`):** Create a typed `assets` helper exporting verified paths for `home_sections`, `pages`, `icons`, `avatars`, `blog_posts`, and `shapes` so zero hardcoded typos occur.
3. **Phase 3 — Remove Duplicate `assets/` vs `public/assets/pack/`:** Keep `public/assets/pack/` as the runtime-served directory and `.gitignore` raw/duplicate working directories if needed to keep deploys lean.
4. **Phase 4 — Reusable `PackIcon` Component:** Build `components/ui/PackIcon.tsx` wrapping `next/image` for `icons/{theme}/{dark|solid|tile}/{name}.png` with crisp sizing (`20px`, `32px`, `48px`).
5. **Phase 5 — Decorative `ShapeLayer` Component:** Build `components/ui/ShapeLayer.tsx` to place `blob_coral_1..3.png`, `dotgrid_coral.png`, `circle_coral.png`, and `squiggle_coral.png` behind section heroes without layout shift.

---

## STAGE 2 — GLOBAL SHELL & NAVIGATION (Phases 6–12)

6. **Phase 6 — Header Services Mega Menu Icons:** Add `PackIcon` (`tile/` variant) beside each of the 4 columns and 16 service links in `components/layout/Header.tsx`.
7. **Phase 7 — Services Mega Menu Pill Icons:** Add `ui/` icons to *UI/UX Design*, *Testing & QA*, and *DevOps & VPS Management* pills.
8. **Phase 8 — Hire Developers Mega Menu Icons:** Wire `icons/coral/tile/{android,flutter,cloud,code,etc}.png` into the 13 Hire Developer links in `Header.tsx`.
9. **Phase 9 — Hire Mega Menu Right Brand Card:** Use `pages/hire/mern_card.png` (or `placeholders/logo_mark_placeholder_coral.png`) in the dark right-hand card of the Hire Mega Menu.
10. **Phase 10 — Solution Dropdown Cards:** Add `pages/solution/*_card.png` thumbnails to the 3 Solution cards (*QR Verification*, *Admission Kiosk*, *AI Interview Assistant*).
11. **Phase 11 — Footer Dark Pattern Background:** Layer `home_sections/footer_background_coral.png` subtly (`opacity-15`) behind `components/layout/Footer.tsx`.
12. **Phase 12 — Floating Widget & Alert Bar Polish:** Use `icons/ui/` for WhatsApp/chat/scroll-top accents in `FloatingWidgets.tsx`.

---

## STAGE 3 — HOME PAGE SECTIONS H1–H15 (Phases 13–25)

13. **Phase 13 — H1 Hero Backdrop:** Layer `home_sections/hero_background_coral.png` + `shapes/dotgrid_coral.png` behind `HeroSection.tsx` alongside `/assets/new/digital-innovation-at-work.png`.
14. **Phase 14 — H1 Floating Badges:** Replace Lucide badge icons in `HeroSection.tsx` with `icons/coral/solid/bolt.png` and `icons/coral/solid/aibot.png`.
15. **Phase 15 — H3 What Do We Deliver? Icons:** Replace the 4 Lucide icons in `DeliverSection.tsx` with `icons/coral/tile/` icons (`code`, `android`, `palette/bulb`, `aibot`) alongside `/assets/new/modern-teamwork-and-digital-analytics.png`.
16. **Phase 16 — H4 Milestones Background & Icons:** Add `shapes/circle_coral.png`, `circle_sunset.png`, `circle_ocean.png` behind the 3 `ColorCard`s in `MilestonesSection.tsx` with `/assets/new/modern-workspace-growth-journey.png`.
17. **Phase 17 — H5 Industries Dark Panel Texture:** Apply `home_sections/industries_panel_coral.png` as a subtle background texture inside `IndustriesSection.tsx`.
18. **Phase 18 — H5 All 12 Industry Cards (`pages/industry/`):** Map each of the 12 industries in `data/industries.ts` to its dedicated `pages/industry/{slug}_card.png` / `*_hero.png` image.
19. **Phase 19 — H6 Why Choose Us & H7 About Strip:** Pair `/assets/new/glowing-shield-of-tech-benefits.png` with `shapes/squiggle_coral.png` and `icons/coral/tile/check.png` in `WhyChooseUsSection.tsx`.
20. **Phase 20 — H8 Tech Stack Section:** Enhance `TechStackSection.tsx` with `shapes/blob_slate_1.png` backdrop and matching `icons/` tiles where available.
21. **Phase 21 — H9 Estimate Banner Backdrop:** Layer `home_sections/estimate_cta_banner_coral.png` behind `EstimateBannerSection.tsx` alongside `/assets/new/project-estimate-desk-setup.png`.
22. **Phase 22 — H10 Success Stories Mockup Covers:** Use `pages/home/` and `pages/solution/` cards in `SuccessStoriesSection.tsx` for the 3 featured case studies.
23. **Phase 23 — H11 Latest Projects Thumbnails:** Add project preview images from `pages/` into `LatestProjectsSection.tsx`.
24. **Phase 24 — H12 Testimonials World Map & 6 Avatars:** Replace the SVG dot map in `TestimonialsSection.tsx` with `home_sections/world_dot_map_coral.png` and replace initials circles with `avatars/avatar_01.png` – `avatar_06.png`.
25. **Phase 25 — H14 Journal Blog Covers:** Replace the solid `#222222` text-only cover boxes in `JournalSection.tsx` with `blog_posts/post_01.png` – `post_03.png`.

---

## STAGE 4 — INNER PAGES & TEMPLATES (Phases 26–39)

26. **Phase 26 — `/services` Overview Cards:** Add `pages/services/*_card.png` thumbnails and `icons/coral/tile/` icons to every card in `app/services/page.tsx`.
27. **Phase 27 — `/services/[slug]` Dynamic Hero & Process Icons:** Map each service slug in `data/services.ts` to its matching `pages/services/*_hero.png` and `*_banner.png`.
28. **Phase 28 — `/hire-developers` Overview Cards:** Map each role in `data/hire.ts` to `pages/hire/{role}_card.png` (e.g., `android_card.png`, `flutter_card.png`, `devops_card.png`).
29. **Phase 29 — `/hire-developers/[slug]` Hero Visuals:** Display `pages/hire/{role}_hero.png` and `*_banner.png` on every hire detail page.
30. **Phase 30 — `/industries` & `/industries/[slug]` Visuals:** Wire `pages/industry/{ind}_hero.png` and `*_card.png` across all 12 industry pages.
31. **Phase 31 — `/solutions` & `/solutions/[slug]`:** Wire `pages/solution/{sol}_hero.png`, `*_card.png`, and `*_banner.png` for QR Verification, Admission Kiosk, and AI Interview Assistant.
32. **Phase 32 — `/case-studies` & `/case-studies/[slug]`:** Add hero banners, result icons (`icons/coral/solid/chart.png`), and `avatars/avatar_07..10.png` for client quotes.
33. **Phase 33 — `/portfolio` Gallery Thumbnails:** Add cover images from `pages/` and `blog_posts/` to all 6+ portfolio cards in `app/portfolio/page.tsx`.
34. **Phase 34 — `/blog` & `/blog/category/[cat]` Covers:** Wire `blog_posts/post_01.png` – `post_05.png` (and `post_06..12.png` as new posts are added).
35. **Phase 35 — `/blog/[slug]` Hero & Author Avatar:** Display the post's `blog_posts/post_*.png` cover image and `avatars/avatar_01.png` for author byline.
36. **Phase 36 — `/about` Company Visuals:** Integrate `pages/company/about_hero.png`, `about_banner.png`, and `about_card.png` into `app/about/page.tsx`.
37. **Phase 37 — `/careers` Page Visuals:** Integrate `pages/company/careers_hero.png` and `icons/coral/tile/careers.png` into `app/careers/page.tsx`.
38. **Phase 38 — `/contact` Page Visuals:** Integrate `pages/company/contact_hero.png`, `contact_card.png`, and `icons/coral/tile/{chat,clock,building}.png` into `app/contact/page.tsx`.
39. **Phase 39 — `/estimate-project` Wizard Icons:** Add `icons/coral/tile/calc.png` and step icons to the 4-step Estimate Wizard.

---

## STAGE 5 — UTILITY, ADMIN, PERFORMANCE & QA (Phases 40–50)

40. **Phase 40 — `/faqs`, `/privacy-policy`, `/terms-and-conditions`:** Add `pages/utility/*` header banners for visual consistency.
41. **Phase 41 — `/thank-you` & `/not-found`:** Add `pages/utility/` illustrations to `app/thank-you/page.tsx` and `app/not-found.tsx`.
42. **Phase 42 — `/admin` & `/admin/login`:** Add `placeholders/logo_mark_placeholder_coral.png` branding and `icons/coral/dark/` icons to Admin Console summary cards.
43. **Phase 43 — `next/image` Responsive `sizes` Audit:** Ensure every `<Image>` has accurate `width`, `height`, and `sizes` attributes for mobile (`390px`) through desktop (`1440px`).
44. **Phase 44 — Asset Weight & Format Optimization:** Convert large `1.7MB+` PNGs in `public/assets/new/` to compressed WebP (`<250KB`) to keep LCP `< 2.5s`.
45. **Phase 45 — Alt Text & Accessibility Audit:** Verify every `PackIcon`, avatar, blog cover, and hero image has descriptive `alt` text (and `alt=""` + `aria-hidden` for purely decorative `shapes/`).
46. **Phase 46 — Dark/Light Contrast Check:** Verify all text layered over `home_sections/*_background_*.png` meets WCAG `>= 4.5:1` contrast.
47. **Phase 47 — TypeScript & Link Integrity Check:** Run `npm run build` and verify zero 404s on any `/assets/pack/...` or `/assets/new/...` path.
48. **Phase 48 — Responsive Breakpoint QA:** Test `360px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` viewports to ensure decorative `shapes/` never cause horizontal overflow.
49. **Phase 49 — Cache Headers for `/assets/`:** Confirm `deploy/nginx.conf` serves `/assets/` with long-lived `Cache-Control` headers.
50. **Phase 50 — Final Production Sign-Off:** Run Lighthouse (Mobile Perf `>= 90`, A11y `>= 95`, SEO `100`) and verify zero broken image requests in DevTools Network tab.
