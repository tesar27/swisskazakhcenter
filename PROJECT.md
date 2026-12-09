# Project guide

## Run and check

From the project folder:

```bash
pnpm install      # first setup
pnpm dev          # http://localhost:3000
pnpm lint         # check code
pnpm build        # check the production build
```

Save changes to see them in the development server. Before publishing, run lint
and build, then check the site on mobile and desktop.

## Where to make changes

- `src/app/page.tsx`: home page and section order. Some sections are commented
  out; uncomment their imports and components to show them.
- `src/components/home/`: home page sections. `hero.tsx` also renders News.
- `src/components/layout/`: header and footer.
- `src/i18n/translations.ts`: most visible text in English, Kazakh, German and
  Russian. Update all four languages when changing translated text.
- `material/`: source copy for the About, Culture, Education and Business pages.
- `src/app/about/page.tsx` and `src/data/about-page.ts`: About page layout,
  translations and board-member order. Board images are in `public/BM*.png`.
- `src/components/home/membership.tsx`: Membership category cards and links.
- `src/data/membership-workflow.ts` and `src/components/membership/`:
  category-specific terms, consent and application form behavior.
- `src/data/focus-areas.ts`: translated editorial text and image paths for the
  Culture, Education and Networking pages.
- `src/data/site-content.ts`: header and footer navigation destinations.
- `src/app/globals.css`: shared styles and colors. Most component styling uses
  Tailwind classes directly in the component.
- `public/`: images, referenced from the site root (e.g. `/hero-landscape.jpg`).

## Change text in all languages

1. In `src/i18n/translations.ts`, find the text or its key. For example,
   `hero.titleLines` controls the hero heading and `hero.focusAreas` controls
   the button labels.
2. Update the same key in all four sections: `en` (English), `kk` (Kazakh),
   `de` (German), and `ru` (Russian). Keep keys and array item order consistent
   across languages. Changes are not translated automatically.
3. For new text, add the same key to each language and use it in a client
   component via `const { t } = useLocale()` and, for example,
   `{t.hero.primary}`. Reuse an existing key where appropriate.
4. Run `pnpm dev` and use the header language selector to check each translation,
   including longer text on mobile. Run `pnpm lint` and `pnpm build` before
   publishing.

Some text is hard-coded in components or page metadata. Search the project for
the displayed text; move user-facing component text into the translations file
when it needs to change with the language. Navigation URLs are separate from
translated labels and are edited in `src/data/site-content.ts`.

## Darken or lighten the hero

In `src/components/home/hero.tsx`, find the overlay `<div>` immediately after
the hero `<Image>`. Its `bg-[linear-gradient(...)]` contains several
`rgba(13,25,42,...)` colors. The last number is opacity: `0` is transparent and
`1` is fully opaque. Increase values such as `0.42` or `0.35` to darken that
part of the image; decrease them to lighten it. The gradient varies across the
image, so adjust its stops individually and keep the white text readable.
Replace `public/hero-landscape.jpg` or change the image's `src` to use another
background.

## Adjust the large viewport

The homepage hero in `src/components/home/hero.tsx` uses
`min-h-[min(760px,calc(100svh-7rem))]`: it fills the small viewport height
(`100svh`) minus approximately `7rem` for the header, up to 760px. Its
`py-24` padding and content can make it taller on smaller screens. Adjust
`760px`, `7rem`, or the padding to change the effect; check mobile as well as
desktop. The background uses a `fill` image with `object-cover`, so it crops
instead of stretching.

The three focus-area pages use `min-h-dvh` on their main content so even a short
page fills at least the dynamic viewport height; content can grow beyond it.
Their editorial text is constrained to `max-w-5xl` and the photo gallery to the
narrower `max-w-4xl` and 92% (88% on larger screens) of the available width,
with responsive side padding. Edit these classes in
`src/components/home/focus-area-page.tsx` to adjust the margins. Their
photographs use the matching `culture1`/`culture2`, `education1`/`education2`,
and `networking1`/`networking2`/`networking3` files in `public/`.

## Move the hero buttons

In `src/components/home/hero.tsx`, find the `<ul>` containing
`t.hero.focusAreas`:

- Change `mt-9` to adjust the space above the buttons (`mt-12` moves them down).
- Change `justify-center` to `justify-start` or `justify-end` to align the row.
- Change `gap-8` to adjust spacing between buttons; change `w-40 sm:w-44` on
  each `<li>` to adjust their width.
- The parent uses `text-center`; adjust it if you also want to move the heading.
  Use responsive prefixes such as `sm:` for different screen sizes and check
  that buttons wrap comfortably on mobile.

The focus-area links go to `/culture`, `/education` and `/networking`. Change
their destinations in `focusAreaLinks` in `hero.tsx`. Their labels are in
`hero.focusAreas` in the translations file. The alternative primary and
secondary links in this component are commented out.

## Create a page and link to it

1. Create a `page.tsx` inside a new folder under `src/app/`. The folder name
   becomes the URL. For example, `src/app/community/page.tsx` creates
   `/community`:

   ```tsx
   import { Footer } from "@/components/layout/footer";
   import { Header } from "@/components/layout/header";

   export default function CommunityPage() {
     return (
       <>
         <Header />
         <main>
           <h1>Community</h1>
         </main>
         <Footer />
       </>
     );
   }
   ```

   The root layout provides the locale provider, but the header and footer are
   currently rendered by each page, not by the root layout. Add translations
   for new visible content; components using `useLocale` need `"use client"`.
2. Use `Link` for navigation, styled like a button. For example:

   ```tsx
   <Link href="/community" className="inline-flex min-h-12 items-center justify-center px-6 py-3">
     Community
   </Link>
   ```

   Import `Link` from `next/link` and translate the label. Give each item an
   explicit, stable destination rather than using translated text as a URL.
   Use a `<button>` for actions and `Link` for navigation.
3. To change a header/footer destination, edit its `href` in
   `src/data/site-content.ts`. For home page sections, use paths such as
   `/#membership` rather than `#membership` so links also work from new pages.
   The header's separate sponsorship links in `header.tsx` need the same change.
   A section link works only when its matching `id` is rendered; Events and
   Networking are currently commented out on the home page. About links to the
   separate `/about` page.

Visit the new URL and test each link, including the mobile menu and language
switcher. Keep focus styles and accessible text when restyling links.

## Membership applications

The Membership section offers Individual and Company categories. Their buttons
open `/membership/rules?category=individual` or
`/membership/rules?category=company`; each rules page requires consent before
continuing to `/membership/apply` for the matching category. Terms, field
definitions and localized form labels are in `src/data/membership-workflow.ts`.
The application form uses browser validation and requires personal-data
consent. Temporary rules and data-consent selections are cleared when the
visitor leaves the related application flow. Submission is handled by the
Node.js Route Handler at
`src/app/api/forms/route.ts`, which validates the fields before sending the
application through Nodemailer.
The project has Next.js Cache Components enabled, so the handler uses the
default Node.js runtime; do not add a `runtime` segment export.

## Sponsorship page and applications

The Sponsorship navigation opens `/sponsorship`, which explains the manual
follow-up process and links to `/sponsorship/apply`. The Sponsors section's
`BECOME A SPONSOR` button also opens the application form. Its required fields,
localized copy and submission confirmation are in
`src/data/sponsorship-workflow.ts`; the API sends inquiries with the subject
`Sponsorship Inquiry`.

Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` as server-only
environment variables. `SMTP_TO` optionally overrides the recipient address
(defaults to `info@swisskazakhcenter.ch`). Copy `.env.example` to `.env.local`
for local development and replace its placeholder credentials. Never commit
real credentials or expose them through `NEXT_PUBLIC_` variables. On Vercel,
add these variables in the project’s **Settings → Environment Variables** and
redeploy after saving them.

## Change focus-area image sizes

Gallery sizing for Culture, Education and Networking is controlled in
`src/components/home/focus-area-page.tsx`. Culture and Education use a single
image column within `w-[92%] sm:w-[88%] max-w-4xl`, making each photo about twice
as wide as the previous two-column layout on desktop. Networking uses a wider
`w-full max-w-6xl` gallery, with one column below `xl` and two columns at `xl`;
the wider gallery and fewer columns make each desktop image about twice as wide
as before. Change these wrapper width and grid-column classes to adjust the
displayed image sizes.

Each image box uses `aspect-[3/2]` and `object-cover`. Change the aspect ratio
to make the boxes taller or wider. `object-cover` fills each box without
distorting the photo, cropping it as needed. For the best fit, use images around
3:2 and at least 1200 × 800 pixels.

All image boxes use the same `aspect-[3/2]` ratio. Adjust the gap classes to
change the spacing between photos. The layout classes are selected by
`labelIndex` (`0` Culture, `1` Education, `2` Networking), so they can be
customized for one page without changing the others.

To replace a page's photos, edit its entry in `focusAreaImages` in
`src/data/focus-areas.ts` and update each `alt` description. Put the image in
`public/` and reference it from the site root, for example `/culture1.jpg`. The
`sizes` prop on `<Image>` describes the expected rendered width to the browser
for image delivery; update it if you change the gallery's responsive layout.
It does not set the image's displayed dimensions.