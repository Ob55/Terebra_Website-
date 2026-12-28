# Launch sign-off

The site was rebuilt on 9 December 2026 to two client documents:

- **Website Upgrade Brief**, Terebra AgriService and Terebra Botanicals websites (Elijah Njoroge Kang'ara, 8 Dec 2026)
- **TereBra Website Strategy and Developer Reference v2** (8 Dec 2026). This supersedes the brief's positioning. The brief's technical and compliance requirements still apply.

Both documents say that **nothing goes live until Elijah signs it off**. Pushing to `main` deploys to production (Vercel). This branch must not be merged until every **blocking** item below is ticked or explicitly waived in writing.

Where each item appears in the code is given in brackets.

---

## 1. Knowledge and archive (blocking)

- [ ] **Dr Jack Githae's written consent** to use his name, story, quotes and (later) image. This covers the whole of `/knowledge-keepers`, the homepage feature and the Botanicals brand card (`src/pages/KnowledgeKeepers.jsx`, `src/pages/Home.jsx`, `src/data/brands.js`).
- [ ] **Confirmed relationship.** The brief describes him as patent holder and knowledge originator, "beyond an advisor or partner role". The site calls him "the source of the knowledge behind our work: an elder and originator, not a product endorser."
- [ ] **"56 years of practice"**: verify. It appears on the homepage, Knowledge Keepers and in the Indigenous Knowledge Centre text (`src/data/knowledge.js` → `keeperFigures`).
- [ ] **"15 volumes of knowledge"**: verify, and supply titles and covers. v2 phrases it as "described by the TereBra team". That attribution was left out of the public copy, so the figure must be confirmed before it can stand alone.
- [ ] **Career facts**: formal agricultural training; livestock development "with FAO and UNDP"; SAMTECH, Nyeri ("reported pioneering processing and training facility, 2002–03"); KEMRI medicinal-plant screening collaboration. Confirm the nature, dates and current status of each. The timeline shows **no dates** until they are confirmed (`keeperTimeline`).
- [ ] **Commonwealth Secretariat support and the WHO regional committee role** (from the speaker profile) are **not on the site**. Add them only once dates and affiliations are confirmed.
- [ ] **Patent.** The site does **not** cite it. If it is to be mentioned, the brief requires its exact title and number.
- [ ] **Which plants and knowledge areas** he is comfortable having named publicly. None are named yet.
- [ ] **Other knowledge keepers or communities** to feature alongside him?
- [ ] **Benefit-sharing understanding** in place (Protection of Traditional Knowledge and Cultural Expressions Act, 2016). The site states this as a commitment (`knowledgeCommitments`).
- [ ] **Approved portrait** (and ideally a short field or nursery video). Until then, the portrait slots on `/knowledge-keepers` and the homepage feature show captioned Mount Kenya forest photographs. Deliberately, no photo of any other person stands in for him.
- [ ] Historical quote on climate change and antimicrobial resistance: **not used**. If wanted, use it only in an educational article, after checking the original source and consent.

## 2. Scientific credibility (blocking)

- [ ] KEMRI, WHO, FAO, UNDP, Commonwealth and SAMTECH: confirm exact relationships, dates and permissions. The Knowledge Keepers "Research context" section states plainly that mentioning research "does not mean any institution has tested, approved or endorsed TereBra or its products".
- [ ] **No institutional logos** are used anywhere. Keep it that way unless written permission is received.
- [ ] If KEMRI articles are cited, add links to the original articles (brief: "with links to the original articles").

## 3. Products and health wording (blocking)

- [ ] A lawyer or regulatory adviser reviews all product and health wording (brief requirement). That covers `/shop`, the Botanicals brand card and the health disclaimer (`src/components/HealthDisclaimer.jsx`). It also covers the seven pack fronts shown on `/shop`: the artwork prints working names that could read as health claims, including "Heart & Circulation", "Easy Breathing" and "Detox".
- [ ] **"Organic"** appears in v2's adopted wording: "Organic wholeness" (Uzima Farm Shops) and "an end-to-end organic and regenerative agricultural value chain" (homepage). v2 itself says not to claim organic certification without evidence, and the brand name *TereBra Botanicals* was chosen over *Terebra Organics* for exactly this reason. Confirm or reword (`src/data/brands.js`, `src/pages/Home.jsx`).
- [ ] **"Prevention" / "preventive care"** appears in v2's homepage copy ("holistic preventive care", "nourishment, prevention and conscious living"). It is used about wellbeing in general, never next to a product, but the reviewer should confirm.
- [ ] **Uzima Collection.** The site shows only the public names and descriptors (Imara Move, Mizani Balance, Moto Spark, Shujaa Men's Tonic, Amani Calm, Pumzi Fresh, Safi Renew). Internal codes and working names never appear (`src/data/uzima.js`). Confirm the descriptors match the Brand Book.
- [ ] **Jar or box?** The product photographs show white jars. The seven pack pictures on `/shop` show boxes with Dr Githae's portrait. Show what the customer will receive.
- [ ] **KEBS.** The "Our standards" list and KEBS wording were removed from `/shop` on 27 December 2026 at Dennis's request. Still to confirm with KEBS in writing: whether the teas need the Standardisation Mark. KS 2676:2017 covers herbal and fruit infusions. The ERP still asks for a permit number per tea.
- [ ] "Offered only once approvals are in place", or similar, still appears in `src/data/brands.js` and `src/data/knowledge.js`. Keep it true or reword it.
- [ ] **Shule subjects** (`src/data/courses.js`) and **Wellness activities** (`src/data/wellness.js`): confirm. The eight listed dates, venues and trail details are proposals, not agreed events.
- [ ] **Children's nutrition** ("age-appropriate, nutrient-rich foods") is v2 copy and is phrased as work in progress. It needs an age-specific nutrition and safety review before any product claim, and no developmental outcomes are claimed.

An automated check (see "Verification" in the README) confirms that the built pages contain none of: *cure, treat, treatment, HIV, malaria, cancer, diabetes,* or the internal codes HT01–HT07.

## 4. Operations, brands and impact (blocking)

- [ ] **Three brands** (TereBra AgriServices, TereBra Botanicals, Uzima Farm Shops). The site presents them as parts of one enterprise, not separate legal entities. Confirm. Status badges are *Operating* / *Launching* / *Planned* (`src/data/brands.js`).
- [ ] **Uzima Farm Shops**: confirm it is shown as *Planned*. No shop locations are shown (v2: "only once operational").
- [ ] **Indigenous Knowledge Centre**: shown as *proposed*. Confirm.
- [ ] **Falcon, GreenFAJ, GreenHedge**: v2 names them as examples or related workstreams, but their commercial relationships are unconfirmed, so **they are not named on the site**. Supply a one-line description of each if they should appear.
- [ ] **Consultancy services list** (brief: "to confirm"). Currently: land restoration, regenerative farming, food and feed value chains, livestock and bees, nurseries, agribusiness advisory (`src/data/consultancy.js`).
- [ ] **Project sites**: Matiliku (Makueni), Kigogoini (Nyeri) and Kiptangwanyi (Nakuru) are carried over from the old site and described neutrally as "an active TereBra site". Galana, Kano Plains, Trans Nzoia, Laikipia and Kibwezi are shown as "under assessment". Confirm each is still accurate and what work happens there (`src/data/locations.js`).
- [ ] **Impact figures**: none are published. Every measure on `/impact` reads "Being verified". Supply verified hectares, trees, species, growers and people (brief: "No estimates published as facts").
- [ ] **Partner names and logos**: only those who have agreed in writing.
- [ ] **Mission statement** (brief: Elijah to supply). The current mission and vision on `/about` are drafted from the brief's "core purpose" and v2's legacy copy.
- [ ] **Before-and-after photographs**: `/land-restoration` currently shows a degraded riverbank (Migori, Kenya) next to a restored exclosure (Tigray, Ethiopia). They are captioned as two different places that are not TereBra sites. Supply dated before-and-after photographs of the same spot on TereBra land.
- [ ] **Indigenous species list** with local and botanical names for `/land-restoration` (team to supply).

## 5. Brand and content decisions

- [ ] **Tagline**: on 27 December 2026 Dennis changed it to *Quantum wellness from nature to soul.* The seven tea packs still print the old one. Previously *Restore the land. Renew life.* (Elijah's preference, adopted as master tagline in v2). The brief says Dennis and Zeph help make the final choice.
- [ ] **Spelling**: brand copy uses *TereBra* (v2). The registered name *Terebra Agri Services Ltd (PVT-OD16985J)* is kept in the copyright line, legal pages and structured data.
- [ ] **Logo**: the existing `public/logo.png` and `logo-light.png` still read "Terebra Agri Services". Supply the Brand Book logo family (SVG) for TereBra AgriServices.
- [ ] **Photography**: the hero shows one openly licensed placeholder photo, a tree nursery in the Kerio Valley. The jar photographs on Home, Botanicals and Shop are TereBra's own (`src/data/productPhotos.js`). The seven pillar sections on `/360-approach` use openly licensed Wikimedia Commons photos chosen to match each pillar (`src/data/pillarPhotos.js`). Their captions describe only what each photo shows, and they are not TereBra's own work. The species, degraded/restored, Knowledge Keepers and Home images come from the same source (`src/data/sitePhotos.js`). All of these are credited on `/credits`. Replace them all with TereBra's own photography when available. Supply real photos of nurseries, planting days, restored sites (dated before and after shots of the same spot), plants and people, with permission from anyone shown.
- [ ] **Supplied photographs** (`src/data/suppliedPhotos.js`: farm shop, hike, yoga, herbs). They came with Dennis's v3 design with no source recorded. **Before publishing**, confirm who took each one and that we may use it, or remove it. Two were left out: `breath-1` carries a stock-library watermark, and `workshop-3` shows identifiable people.
- [ ] **v3 design (live 28 December 2026).** Dennis's layouts are in `src/design/v3.css` and the main pages. Left out until there is evidence: hectares, yields, crops, years of experience, "100% traceable", "0 synthetic chemicals", "48hr" and farm prices. Also left out: the tea health claims, and two photos with Dreamstime watermarks (`breath-1`, `renew-800`). **To confirm:** who owns the photos in `public/v3/` (`src/data/v3Photos.js`) and that we may use them.
- [ ] **AgriServices six steps** and **Uzima shelves** (`src/pages/AgriServices.jsx`, `src/pages/Uzima.jsx`): confirm we offer these. The v3 figures (3,200 ha, 85% yield improvement, 100% traceable, zero synthetic chemicals and others) and the farm produce prices were left out until there is evidence.
- [ ] **Founders sentence** is used verbatim on `/about` and nowhere else. No individual founder is profiled.

## 6. Two-site plan

- [ ] **TereBra Botanicals web address.** Set `BOTANICALS_URL` in `src/data/site.js`. While it is `null`, every "Shop at TereBra Botanicals" button becomes "Join the TereBra Botanicals waitlist" (a products enquiry), and the homepage hides its "Explore our products" button.
- [ ] Is "TereBra Botanicals" registered as a business or trade name? (KIPI filing.)
- [ ] Do both sites launch together, or the corporate site first?
- [ ] **Shop location.** The brief puts the shop on a separate Botanicals site. On 24 December 2026 Brian chose to build it here, on `/shop`, switched off. Elijah to agree. Everything needed before it opens is listed in [`shop.md`](shop.md).

## 7. Data and technical

- [ ] **Form delivery**: set `VITE_FORM_ENDPOINT` (see `docs/forms.md`). Each submission carries `enquiry_type` (restoration / partnership / consultancy / products / research / media / other) for routing.
- [ ] **Privacy policy** (`src/data/privacyPolicy.js`, rendered at `/privacy`): v1.1 (approved by the CTO, 14 December 2026) is live. It also covers the TereBra Botanicals shop and M-Pesa payments, so the shop site should link to this `/privacy` page. Add the ODPC data-controller registration number to "Who we are" once it is issued. Confirm the 24-month retention for unconverted enquiries, that Formspree is the form provider, and that the Sharp Center address is the registered office. Terms of use dated 9 December 2026. A Kenyan data-protection practitioner should review both pages. On 27 December 2026 both pages were edited for punctuation and the new brand order, so they need approving again. Bookings and the assistant are not yet covered.
- [ ] **Analytics**: not installed (brief "must have"). Adding Google Analytics needs a measurement ID, a cookie consent banner, an update to the privacy policy's "Cookies and tracking" section, and CSP changes in `vercel.json`. None of this has been done.
- [ ] **Editable content system (CMS)**: brief "must have". The site is a static React build, so content lives in `src/data/*.js` and the page files, and edits need a developer. Options: a Git-based CMS (Decap, TinaCMS) over the existing data files, or a headless CMS (Sanity, Contentful) fetched at build time. Decision needed.
- [ ] **Google Business Profile** link: not supplied.
- [ ] **WhatsApp**: +254 726 535 597 on every page. Confirm that number is on WhatsApp Business and monitored.
- [ ] **LinkedIn and other social links**: not supplied.
- [ ] Kiswahili versions of key pages and a newsletter sign-up: "nice to have", not built.
- [ ] Backups, admin credentials, staff training and handover: brief requirement, outside the code.
