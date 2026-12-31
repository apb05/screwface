# SCREW FACE PRODUCT — website

Store front for the Winter 26 drop. All content is edited in **Pages CMS**; GitHub Pages
rebuilds the site by itself (with Jekyll) after every save. No servers, no paid services.

## Editing the site (no code)

1. Go to <https://app.pagescms.org> and sign in with the GitHub account that owns the repo.
2. First time only: install the Pages CMS GitHub App and give it access to `screwface`.
3. Open `screwface`, change something, press **Save**. The live site updates in a minute or two.

| In the CMS | What it changes |
|---|---|
| Shop → Products | Add, remove, reorder, hide, sold out, prices, photos, sizes |
| Shop → Categories | Product groups and the shop filter buttons |
| Shop → Product page text | Fold-out info, size guide link, notes |
| Pages → Home / Shop / Lookbook / Our Story | Every section: edit, drag to reorder, add, delete |
| Pages → Extra pages | Create new pages. "Size Guide" becomes `size-guide.html`; link to it from Menus |
| Menus | Top menu, dropdowns, current drop, footer links, social links |
| Settings | Colours, fonts, logo, sizes, bundle deal, checkout link, sign-up link, footer |
| Buttons and small text | Every button, bag message and small label |
| Photos / Videos | The media libraries |

Good to know:

- **Text styles:** a new line is a line break. `*asterisks*` give the light or italic accent style.
- **Prices in sentences** ("four for $125") are ordinary text. After a price change, also check
  Home, Shop, Lookbook, Product page text, Categories and the footer menu.
- **Uploads:** photos up to 10 MB (2000px wide is plenty), videos up to 20 MB. For the music
  video, paste a YouTube link in its section instead.
- **Undo:** every save is a commit, so any earlier version can be restored from GitHub history.
- **Collection names:** proper names (The First Cut), never seasons or dates.
- **Someone else editing:** invite them by email under Collaborators; they need no GitHub account.

## How it is built

```
.pages.yml           What the CMS shows (forms and fields)
_data/*.json         Products, categories, menus, settings, small text
_pages/*.md          The main pages, each a list of sections
_extra/*.md          Pages created in the CMS
_includes/sections/  One template per section type
_layouts/            Page shell, and the product page
assets/js/data.js    Generated from _data at build time
assets/js/main.js    Behaviour, including the bundle maths
```

Do not add a `.nojekyll` file: it would switch the build off. To run it locally you need Ruby:
`gem install jekyll -v 3.10.0 && jekyll serve`.

## Pricing

A bundle deal applies to one category (Settings → Bundle deal) and is worked out in the bag.
The biggest deal is applied first and repeats, and leftovers pay their own price
(5 hoodies → $165, 6 → $195, 7 → $225, 8 → $250). The No Evil tracksuit is priced on its own.

## The catalogue

| Piece | Colourways | Print |
|---|---|---|
| Today For Me Hoodie | Heather Grey, Sky Blue, Bone | today for me tomorrow for you |
| Signature Script Hoodie | Forest Green | script + monogram only |
| Product Of My Environment Hoodie | Black, Red | product of my environment |
| No Evil Tracksuit | Espresso, Lilac | no evil |

## Where the assets came from

**On-model renders** (`m-*.jpg`) — the second batch of eight, three views each. Split into
figures, framed 4:5 with the model at a consistent height, and the space either side filled
by extending the render's own background so there is no visible join. These carry the home
page, the shop grid and every card on the site.

**Flat renders** (`r-*.jpg`) — the first batch of eight, each a front and a back (or a hood
and a pant), split at the true gap between the two garments. Sky blue and forest green only
had one garment in frame, so their second view is a zoom on the print. Now one shot inside
the product gallery.

**Photography** — your twelve flat-lays, cut to 4:5 plus a 16:10 crop of the print area.
These were shot on carpet and a wood floor, so they are **not currently used on the site** —
the product page shows the renders, which are already on white. They are still in
`assets/img`, so any of them can be picked in a product's Photos in the CMS. Where each came from:

| File | Source |
|---|---|
| `grey-1/2/3` | unnamed-2 (front), unnamed-4 (back) |
| `blue-1/2/3` | unnamed-3 |
| `bone-1/2/3` | unnamed-8 (front), unnamed-6 (back) |
| `green-1/2/3` | unnamed-5 |
| `black-1/2/3` | unnamed-9 (front), unnamed-7 (back) |
| `red-1/2/3` | unnamed-11 (front), unnamed-10 (back) |
| `espresso-1/2/3` | unnamed-12 — hood, pant, and the pair |
| `lilac-1/2/3` | unnamed-13 — hood, pant, and the pair |

Film stills also appear in the home rail (`still-*.jpg`).

**Lookbook photography** (`look-*.jpg`) — on-location shots, night and dusk across
Toronto. These carry Looks 01–05 on `lookbook.html`: two pairs of one tall figure (3:4)
and one square, then a single tall figure to close. Cropped from the sources so the
subject sits centred in the tall frames, and so the square ones close on the head and
the print:

| Look | File | Where |
|---|---|---|
| 01 | `look-black.jpg` | waterfront, CN Tower behind |
| 02 | `look-espresso.jpg` | overpass at night |
| 03 | `look-green.jpg` | painted wall |
| 04 | `look-blue.jpg` | the back print, promenade |
| 05 | `look-red.jpg` | skyline at dusk |

Three more were cropped and then pulled — heather grey in the Distillery District, bone
under the hotel neon, and lilac from the back. The sources are still in the image folder
beside the project if they are ever wanted back.

The full-bleed band between Looks 02 and 03 is `look-wide.jpg` — the tricolour tracksuit
against the skyline at dusk, the one landscape frame in the set. The band is `3/2` rather
than `16/9` so the shot runs uncropped, and it shows in colour: the grayscale on that
figure was there because it used to hold a film still. It reads as an interlude rather
than a numbered look. `still-store.jpg` is no longer used anywhere.

**Film** — `SFP Video.mp4` (2:27, 2560×1080) cut into four web clips, 8.7 MB in total:

| Clip | From | Used on |
|---|---|---|
| `hero.mp4` (18s) | 0:00, 0:13, 1:36, 2:16 | home hero — logo over the skyline, the sunrise drive, walking, the outro |
| `campaign.mp4` (8.5s) | 1:32 | home film band, lookbook closer |
| `lookbook.mp4` (8s) | 0:20 | lookbook hero |
| `fit.mp4` (6s) | 1:48 | the details section (cropped vertical) |

Film stills (`still-*.jpg`) fill the editorial slots. Posters sit beside every clip so
the page still reads if autoplay is refused.

Two of these are no longer film frames: `still-crew.jpg` (the home lookbook rail) and
`poster-fit.jpg` (the poster on the details clip) are both crops of a
separate photograph of the same tracksuit at the market — same subject, same location,
much cleaner than the frame grabs they replaced. The ones they replaced are in
`_replaced-stills/`.

## Image update — December 2026

Following the client's notes (more women, different faces, and only the SFP symbol under the
"Screw Face Product" script):

- **On-model shots** are now `on-<colour>-front/back/left/right.jpg` — one model per product,
  five women and three men, generated from the real flat-lay photos so the colour, prints and
  placement match the garments. Cards show the front and turn to the back on hover; the product
  page shows the four angles as a 2×2 grid. The older `m-*` and `r-*` files are no longer used.
- **Campaign shots** `camp-rack`, `camp-flatlay`, `camp-black-detail` and `camp-black-cap` were
  regenerated with the real SFP symbol (no extra marks under the script). The cap shot now has a
  female model.
- **Less crowded:** the lookbook runs eight looks instead of twelve, and the home lookbook rail
  drops the two carpet flat-lay crops.

## Two notes on the design

- The renders sit on near-white while the page is a warm off-white, so the cards read as
  bright tiles. If you would rather they float on the page, the backgrounds can be tinted
  to `#f4f2ed` — say the word.
- **Product photography shows in colour; the film stays black and white.** The site's
  monochrome treatment would have flattened six colourways into one grey, so the
  grayscale filter now applies only to the film and its stills. To put it back, add
  `grayscale(1)` to the `filter` on `.card__media img`, `.ed__media img`,
  `.hslide__media img` and `.pdp__gallery img` in `style.css`.
- The bag drops any line whose product id has left the catalogue, and re-reads price and
  imagery from the catalogue on load — an old bag can never show a stale price.

## Still needed

- **Flat-lays on a white sweep.** The current ones were shot on carpet and a wood floor,
  which is why the site runs on the renders instead. Reshoot them on white and they can
  go straight back into the product gallery.
- Size chart. The PDP says "message us for measurements" in the meantime.
- Real shipping and returns terms — the current copy is deliberately vague.
- The bag is front-end only. `Checkout` goes nowhere until Settings → Checkout link is set, and
  that link does not receive the bag's contents.
- The list sign-up shows its thank-you but saves nothing until Settings → Email sign-up link is set.
- The menu and bag drawer don't trap focus; worth adding before launch.

### Lifestyle photos — second pass
Every lifestyle photo except the forest green ones was replaced with a location shot generated from the real garment photos, each with a different model and setting:
- Home "Made to represent": `ed-red` (gallery), `ed-espresso` (autumn park), `ed-blue` (record store).
- Home lookbook rail: `w26-grey` (lakeside boardwalk), `w26-espresso` (market street), `w26-black` (rooftop at blue hour), `w26-bone` (café terrace), `w26-blue` (beach).
- Lookbook: `look-red` (harbour, replaces `camp-purple-back`: no plum colourway exists), `look-grey` (mountain lookout), `look-lilac` (cherry blossoms), `look-bone` (glasshouse).
