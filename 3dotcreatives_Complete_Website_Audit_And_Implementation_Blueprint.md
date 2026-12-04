# 3dotcreatives — Commercial Website Audit, Strategy & Full-Stack Implementation Blueprint

**Prepared for:** Karanveer Singh Khinchi (Founder, 3dotcreatives) & Engineering Team  
**Subject Domain:** `https://www.3dotcreatives.in/` (with repository inspection at `d:\3dotcreatives` and satellite properties on `*.vercel.app`)  
**Inspection Date:** 2026-12-04  
**Scope & Verification Discipline:**  
This blueprint combines direct HTTP probing (`probe.mjs`, `check_clouds.mjs`, `benchmarks.mjs`), host-verified headless browser rendering (`1440×900` desktop and `390×844` mobile) on `www.3dotcreatives.in`, `educationalportfolio-ten.vercel.app`, and 16 benchmark studios, plus static inspection of the committed `HEAD` (`b374d0b`), the uncommitted working tree (`19` modified files, `2` untracked paths), and the five local satellite repositories.

- Live HTTP/browser observations represent what prospects and search crawlers actually receive today.  
- Uncommitted working-tree edits represent developer intent that has **not** been deployed.  
- Historical analytics, CRM logs, Google Search Console, Cloudinary billing/admin panels, and client publication contracts were **not** provided and are marked **`Not verified — additional access required.`**  
- No external benchmarks, ROI lifts, traffic metrics, client testimonials, or brand permissions have been invented.

---

## Executive Decision Layer: Founder Brief (Monday Review)

### 1. Five Highest-Value Decisions for the Founder

| # | Evidence | Business Consequence | Recommended Action | Smallest Worthwhile Implementation |
|---|---|---|---|---|
| **1. Fix the 64 broken live assets (`dtymagpoi` HTTP 401)** | Direct HTTP `HEAD` and byte-range `GET` checks on `157` unique URLs extracted from live pages show **`64 / 64` assets on `res.cloudinary.com/dtymagpoi` returning HTTP `401` (`0 OK`)**, breaking 100% of live Hospitality, Food, Events, Sports, `/vault` cards (`12` broken posters), and `/studio` hero imagery (`live_probe.json`, `check_clouds.mjs`). Meanwhile, working Hospitality photography exists on `ik.imagekit.io/mrq87h9eg` (`42` OK in `hospitalityportfolio`), working Hospitality videos appear on `dkgzikfwu`, and working Food videos exist on `dm2cselvt` (`206` in `restaurentportfolio`). | Any hotel GM, luxury hospitality marketing head, restaurant owner, or agency producer clicking `/industries/hospitality`, `/vault`, or `/studio` today sees blank frames, broken poster links, and `401` console failures. Paid acquisition or cold outreach into these pages burns founder credibility immediately. | Audit and restore `dtymagpoi` billing/access controls **or** migrate all verified assets cleanly onto one primary Cloudinary (`dkgzikfwu` or unified workspace) / ImageKit delivery pipeline with CI build verification before any promotion. | Run a single asset-migration script updating `lib/data/projects.ts` URLs to working verified hosts (`dm2cselvt`, `dkgzikfwu`, `mrq87h9eg`, `hyycns4x`, `uereox6s`), strip duplicate project entries, and add a pre-build HTTP `200/206` link check script. |
| **2. Replace the black 700vh `StoryCanvas` homepage with immediate proof & buyer routing** | At `scrollTop = 0`, live `https://www.3dotcreatives.in/` renders an almost empty black viewport (`0` `<img>`, `0` `<video>`, `h1s: []`, faint `"THE IDEA"` while `Scene01_Opening` initializes dots/lines at `opacity: 0`). After clicking `Skip story`, `"THE WORK"` still renders empty frames due to `src=""` and `dtymagpoi` `401`s. Worse, `Scene11_Work` renders project cards as unclickable `<div>`s (`components/story/Scene11_Work.tsx`), while modular editorial sections (`components/sections/HeroSequence.tsx`, `FeaturedWork.tsx`, `IndustriesGrid.tsx`, etc.) sit unused in the codebase. | B2B buyers (hotel marketing directors, marble exporters, agency producers) decide trust in the first `3–5` seconds. Forced scroll-jacking hides real visual craft, breaks keyboard/accessibility navigation, hurts first-screen visual SEO (`0` visible `<h1>` initially), and loses senior buyers who will not scroll `700vh` to discover what the studio actually produces. | Replace `app/page.tsx`'s `<StoryCanvas />` entry with an editorial, fast-loading commercial homepage (`<Hero />`, curated Selected Work grid with real links, Buyer Path router, Industry proof strips, Production Process, Verified Credits, Direct Brief CTA). Move any brand manifest storytelling to `/studio`. | Wire a refactored subset of `components/sections/*` into `app/page.tsx` with a real crisp `<h1>`, one curated muted hero reel/poster above the fold, `4–6` verified clickable case cards, and `2` clear primary conversion routes (`/contact?intent=production` and `/vault`). |
| **3. Separate Production Commissions, Hotel Paid Campaigns, and Proof-Gated Services** | Across `app/services/page.tsx`, `app/industries/*`, and the five satellite repos, the studio simultaneously pitches 15+ capabilities—from Rs 2L single-day hospitality restaurant pushes (`restaurentportfolio` with `'DATA REQUIRED'` tags on baseline/reach) and fictional `"ESHORA"` frameworks (`hospitalityportfolio`) to standalone `Website Design`, `SEO`, and unverified `"100+"` claims (`app/studio/page.tsx` vs `"23+"` in `FeaturedWork.tsx`). | Mixing unsubstantiated ROI claims, generic social media management, and web/SEO copy next to luxury hospitality and commercial film dilutes premium perception. Hotel corporate brand teams fear hiring a generalist social agency; performance buyers notice unverified metrics; small properties send unprofitable all-inclusive retainers. | Establish two **Lead Offers** (`Commercial Film & Brand Content` and `Commercial & Catalogue Photography`), one **Selective Add-On** (`Paid Acquisition & Content Campaigns — Hospitality Only`, strictly separating production fee, management fee, and pass-through media spend), `Supporting Post/Direction Services`, and quarantine unproven claims (`Website Design`, `SEO`, speculative ROI stats, unverified client logos). | Update `/services`, `/industries`, `/contact`, and `lib/data/projects.ts` copy to enforce strict offer tiers, add a concise `3`-question budget/scope selector in `/contact`, and remove every `"100+"`, `"340%"`, `"₹2,00,000"`, and unverified client logo claim. |
| **4. Unify fragmented domains, identities, team lists, and contact channels** | Five satellite Vercel repos ship conflicting signals: `hospitalityportfolio` promotes `ESHORA` + `the3dotcreatives@gmail.com` + `mgobzzoe`; `Eventportfolio` rebrands as `EVNTR.LIVE` with fake team names (`Arjun Menon`, `Priya Sharma`, `Kael Rodriguez`, `Zara Khan`) and `evntrlive3dot@gmail.com`; `restaurentportfolio` sets `3dotcreatives.com` canonical tags and WhatsApp-only forms; `educationalportfolio` retains `'919876543210'` dummy numbers in source JS; main site `app/locations/dubai` & `usa` (uncommitted, 404 live) copy-paste `"22+ Brands across GCC"` onto `/locations/usa` with `-9999px` hidden spam paragraphs and a different WhatsApp number (`917340045580`). HQ flips between `Udaipur` and `Nathdwara`. | Multi-property sprawl fragments link equity, triggers brand-trust alarms when prospects cross-check emails/team names/locations, exposes legal compliance risk (unlicensed/unverified client quotes and aspirational logos like Fairmont/Lords), and makes SEO canonicals point to non-canonical domains. | Consolidate brand authority under `https://www.3dotcreatives.in/`. Delete/noindex placeholder & speculative routes (`/locations/dubai`, `/locations/usa`, `/journal`, `/lab`), standardize HQ naming (`Udaipur Studio & Production Base — Nathdwara, Rajasthan`), pick **one** primary studio email (`hello@3dotcreatives.in` or `team@3dotcreatives.in`) and **one** studio phone (`+91 72969 02012`), and remove fictional staff or unverified client logos. | Keep main Next.js site as the canonical property; delete `app/locations/` from uncommitted branch; configure `301` redirects from legacy/duplicate slugs and decide `301` vs teardown of the `5` `.vercel.app` experiments once verified media are moved back to main Vault. |
| **5. Replace WhatsApp-dumping & silent Formspree calls with durable intake + clear SLAs** | On `www.3dotcreatives.in/services` and `/industries/[industry]`, every CTA bypasses structured intake and opens `wa.me/917296902012`—and on mobile `<768px`, `.services-cap-cta { display: none !important; }` hides **all 5 service Enquire buttons completely**. Meanwhile `/contact` posts raw browser `fetch` directly to Formspree (`moveeged`) with dim `10px` `rgba(255,255,255,0.3)` unlinked labels, and mobile renders contact details above the form. | Serious corporate, marble-export, and agency buyers write project briefs at desktops and expect written receipts and NDA/estimate workflows—not blank mobile screens or undocumented WhatsApp chats. Browser-direct Formspree calls silently drop leads on adblockers or outages with no staff retry queue. | Route every primary CTA to a structured, mobile-first project brief on `/contact` (or deep-linked `/contact?service=...&industry=...`) backed by a Next.js `POST /api/enquiries` Route Handler persisting into a PostgreSQL `enquiries` + `notification_outbox` table before triggering email delivery. Treat WhatsApp strictly as an optional secondary fast-chat link. | Implement accessible `ContactForm` (`16px` inputs, `>=4.5:1` label contrast, form-first mobile layout, zero hidden CTAs) + thin Next.js Route Handler saving to Postgres/Supabase (`@supabase/supabase-js` is already installed in `package.json`!) with transactional email outbox + durable reference ID. |

---

### 2. How Projects Are Bought and Delivered (Commissioning Map)

Before scoring layouts or visual polish, every template must answer the commercial questions asked by actual commissioning buyers:

| Priority Buyer | Commissioning Trigger | Decision-Maker & Approver | Asset Needed & Usage Context | Core Objection | Evidence Needed on Site | Scope Boundary | Next Action & Follow-Up Owner |
|---|---|---|---|---|---|---|---|
| **Luxury Hotel Group** *(established marketing / revenue team)* | New property opening, room renovation, seasonal flagship campaign, or OTA/brand gallery refresh | **DM:** Brand Marketing Manager / Director of Marketing<br>**Approver:** GM / VP Brand / Regional Revenue Head | Hero brand film (`60–90s` + `15s` cutdowns), architectural & suite interiors, F&B & spa stills across rooms for website, OTA portals, PR & in-room screens | *"Can an independent studio maintain lighting, colour, and brand consistency across 40+ spaces and multi-day hotel operations without disrupting guests?"* | Verified multi-room & exterior hospitality proof (`Chandravilla`, `Chomu Palace` once restored & permissioned), crew discipline, approval workflow, color-grading consistency, explicit delivery formats & commercial buyout usage rights | **Production-Only.** Never pitch social calendar management or paid ads to this buyer unless explicitly requested. | **Action:** Request Production Estimate / Treatment Call (`/contact?track=production-commission`)<br>**Owner:** Founder / Executive Producer (Karanveer Singh Khinchi) |
| **Hotel or Resort** *(buying content + paid campaigns)* | Low direct-booking share, high OTA commission dependency, off-season occupancy dip, banquet/wedding demand gap | **DM:** Owner / Managing Director / General Manager<br>**Approver:** Owner + Finance / Revenue Manager | Short-form vertical reels (`9:16`), hero ad creatives, room & wedding packages landing visuals, Meta/Google ad creative sets | *"We tried agencies before—we got nice reels, zero bookings, and fuzzy reporting that mixed ad spend with studio fees."* | Clear separation of **(1) Production Shoot Scope**, **(2) Campaign Management Fee**, **(3) Pass-Through Ad Spend**, and **(4) Reservations Follow-Up SLA**; honest qualification rules (distinguishing **guest booking enquiries** from **3dotcreatives studio sales leads**) | **Selective Add-On (`#hotel-campaigns`).** Accepted only where property commits separate minimum media budget + dedicated reservations follow-up contact. | **Action:** Book Campaign Scope & Media Audit (`/contact?track=hospitality-growth`)<br>**Owner:** Founder + Paid Media Lead (must clarify who manages ad buying weekly) |
| **Small Property / Boutique Stay** *(seeking all-inclusive management)* | New homestay/boutique opening wanting `"shoot + reels + branding + website + ads"` under tight one-person monthly retainer | **DM & Approver:** Solo Property Owner / Family Proprietor | `1`-day photo + short-form reel bank (`15–25` stills, `3–4` vertical cuts) for Instagram, Google Business Profile, Booking/Airbnb | *"Can you just handle all our marketing monthly within a modest fixed budget?"* | Transparent entry scope card: fixed-day **Starter Visual Bank** (`1–2` shoot days, one deliverable drop) OR explicit qualification / curated external partner referral for low-budget monthly retainers | **Narrow or Refer.** Never accept open-ended full-stack social/SEO retainers below studio margin floor; convert to scoped `1–2` day shoot package or refer out cleanly. | **Action:** Qualifying intake filters budget band (`< ₹X`) to Scoped Content Sprint card or polite referral notice.<br>**Owner:** Production Coordinator |
| **Marble Exporter & Architectural Stone Brand** *(Udaipur / Kishangarh / Abu Dhabi / EU/US export buyers)* | New quarry block launch, export trade show (`Coverings`, `Stonex`, `Big 5`), architectural specifier catalogue update, B2B distributor onboarding | **DM:** Export Director / Business Owner<br>**Approver:** Managing Director / Family Partners | **True-to-colour slab & finish stills** (honed/polished/leathered lighting calibration, close-up veining macros, book-match pair layouts), installed architectural application shots, quarry-to-gangsaw factory process film (`RK Marble`, `Prem Marble`) | *"Will international architects and slab importers trust vein continuity, natural undertone, and edge polish from these images, or will studio grading distort stone colour?"* | **Flagged Gap Today:** Existing `StoneJourney.tsx` explicitly mocks slab catalogue photography, and `Prem Marble` currently displays only 1 process MP4 (`Best_Marble..._1080P_HD.mp4`) + 4 video-frame grabs—**zero calibrated slab stills**. Must show calibrated color-checker process, slab-series consistency specs, and specify a dedicated catalogue pilot shoot. | **Lead Offer (High-Potential Vertical).** Position Process + Specifier Catalogue as paired B2B export deliverable. | **Action:** Request Specifier Catalogue & Factory Shoot Brief (`/industries/stone` -> `/contact?sector=stone`)<br>**Owner:** Founder + DOP (Preet Suthar / Pradhuman Singh role assignment) |
| **Real Estate & Property Developers** *(Residential Luxury, Plotted Developments, Commercial)* | Pre-launch RERA registration, experience-centre opening, villa completion, NRI/investor pitch deck | **DM:** Marketing Head / VP Sales<br>**Approver:** Promoter / Director | Masterplan & drone neighbourhood films, architectural exterior/interior twilight stills, lifestyle/sample-flat walkthroughs, digital brochure visuals | *"Can this crew navigate site safety, architectural perspective distortion (tilt-shift/verticals), and RERA-compliant visual accuracy (actual site vs renders)?"* | **Awaiting Verified Case Proof:** Repo currently has **zero** real estate case studies in `projects.ts` (`VaultClient` omits `realestate` filter entirely, while `[industry]/page.tsx` cites unverified `118%`/`32%` stats). Must gate case claims until at least 1 real villa/project shoot (`Badnore`/`Prem`/actual RE project) is verified & published. | **Supporting -> Lead Offer once 2 real estate cases are verified.** Avoid fabricated lift stats (`118%`/`32%`). | **Action:** Commission Sample Architecture/Pre-Launch Brief (`/industries/realestate`)<br>**Owner:** Founder |
| **Fashion, Apparel & Footwear** *(Ethnic, Heritage Bridal, D2C Apparel)* | Festive/bridal collection drop, D2C e-commerce PDP overhaul, distributor lookbook | **DM:** Brand Founder / Creative Lead<br>**Approver:** Brand Director | Lookbook hero editorial stills, clean e-commerce detail shots (drape, embroidery texture), short-form campaign motion (`Charvi Fashion`, `DivyaMatrika` Heritage/Mandala/Sunflower, `Shri Radhe`) | *"Can you balance high-editorial mood with clean garment colour/fabric accuracy so wholesale buyers and online shoppers don't return items?"* | Verified multi-collection output across `DivyaMatrika` (`3` distinct collections), `Charvi Fashion` catalogue, `Shri Radhe` (correcting current DB typo that lists Shri Radhe under Hospitality on `/industries`). Show before/after colour consistency & lookbook-to-PDP framing. | **Lead / Core Repeating Vertical** alongside Hospitality & Stone. | **Action:** Book Collection Lookbook Brief (`/industries/fashion`)<br>**Owner:** Founder / Styling Lead |
| **Jewellery & Luxury Product** *(Bridal Gold, Polki/Jadau, Fine Silver, Watches/DTC Goods)* | Bridal season launch, showroom exhibition, high-ticket e-commerce PDP upgrade | **DM & Approver:** Jewellery Owner / Brand Head | Macro reflection-controlled product stills (focus-stacked diamonds/enamel), on-model campaign portraits, high-frame-rate tabletop motion | *"Macro metalwork and gemstones fail quickly with amateurs—do you have true tabletop macro lighting discipline and retouching control?"* | Currently `projects.ts` has **0 dedicated Jewellery case studies** (`VaultClient` even omits the filter). Must execute and upload **1 controlled macro studio test/commission** showing 100% reflection hygiene & retouch breakdown before pitching flagship jewellery houses. | **Awaiting Proof / Supporting Product Offer** until dedicated macro jewellery reel & stills are shipped. | **Action:** Request Product/Tabletop Test Shoot<br>**Owner:** Studio Lighting / Post Lead |
| **Food, Beverage & D2C FMCG** *(Fine Dining, Heritage Cafes, Functional Beverages)* | New menu/outlet launch, seasonal culinary campaign, retail shelf/e-commerce packshot launch | **DM:** Founder / Brand Manager / F&B Director<br>**Approver:** Promoter | Crave-worthy overhead & 45-degree plated stills, bar/pour high-speed tabletop motion (`ShakePlus`), chef-led atmosphere reels (`Sakhdi`), clean packshots | *"Will food actually look appetizing without fake plastic sheen, and will deliverables work for Zomato/Swiggy/delivery thumbnails plus Instagram ads?"* | Fix `dtymagpoi` 401 failures across `Sakhdi` (`9` assets) and `ShakePlus` (`6` assets — deduplicate `shakeplus-sports` & `shake-plus`); strip unverified `₹2,00,000` restaurant claim (`caseStudies.ts` literally holds `'DATA REQUIRED'`). Show clear delivery sizes (landscape menus + `4:5` / `9:16` social). | **Supporting Vertical** (high frequency, lower ticket unless packaged as multi-menu + beverage campaign). | **Action:** Book Culinary / Product Shoot<br>**Owner:** Production Coordinator |
| **Agency or Creative / Marketing Partner** *(Brand Consultancies, Performance Agencies, Outstation PR/Event Firms)* | Agency needs reliable Rajasthan/destination crew, multi-city production execution, or post-production offload under white-label/partner credit | **DM:** Agency Producer / Account Director<br>**Approver:** Creative Director / Managing Partner | Dailies/rushes on schedule, clean graded masters (`ProRes`/clean textless cuts + subtitled/stings variants), clear crew call sheet & asset handoff | *"If we hand a national client's Rajasthan shoot to a Udaipur crew, will they respect our client relationship, lock deliverables on time, and supply clean textless masters?"* | Clear **Named Crew Roles** (`Karanveer`, `Pradhuman`, `Preet`, `Hiyan`, `Dev` with verified credits only), production workflow & call-sheet readiness, explicit white-label/partner non-poach stance, raw/graded master specs, and direct **Production Estimate Request** (`/services#agency-production`). | **Lead B2B Multiplier Offer** (repeat regional execution partner for agencies in Mumbai/Delhi/Dubai/US filming in Udaipur/Jaipur/Jodhpur). | **Action:** Submit Production Estimate / Treatment Scope (`/services#agency-production`)<br>**Owner:** Founder |
| **Education Institutions** *(Residential K-12 Schools, Universities)* | Admissions cycle launch (Nov–Mar), campus infrastructure expansion, alumni/parent trust campaign | **DM:** Principal / Admissions Director<br>**Approver:** School Trust / Chairman / Board | Documentary campus life film (`A Day at Campus`), faculty & parent trust interviews, safe/compliant student framing, infrastructure drone architecture | *"Can your crew film minors safely on an active campus with zero operational disruption and authentic emotion—not cringe ad gimmicks?"* | `educationalportfolio` already shows strong live playback (`uereox6s`, `13` videos, `0` 401s) and `sss-campus-film` exists on main site. Keep **Education** visible on main Vault/Industries cleanly (fixing the current omission on `/industries`!) with child-safeguarding/campus protocol notes—do **not** let it fracture into a detached domain identity. | **Proven Vertical (Keep Integrated)** — reliable seasonal admissions cycle demand (Q4–Q1). | **Action:** Commission Admissions Film Brief (`/industries/education`)<br>**Owner:** Founder |
| **Live Events & Brand Activations** *(Conferences, Cultural Festivals, Luxury Brand Launches)* | Conference, music/cultural activation (`Boost Culture`, `Kota Event`), corporate summit requiring 24–48h same-day highlight cut + archive | **DM:** Event Producer / Brand Experience Head<br>**Approver:** Brand Manager / Sponsor | Fast-turnaround same-day highlight reels (`9:16` + `16:9`), stage & speaker coverage, documentary aftermovie, press-ready photo drops within `12–24h` | *"Do you actually deliver usable press stills overnight, and is `EVNTR.LIVE` a real team or an unverified template?"* | Repair the `10` failing `dtymagpoi` assets on `/industries/events`, `/vault/kota-event-coverage`, and `/vault/boost-culture-event`. **Retire `EVNTR.LIVE` fake team roster immediately.** Anchor Events as a specialized **Live Capture & Fast-Turnaround Unit** under 3dotcreatives with explicit `24h` press-still SLA. | **Supporting Service** (cash-flow & network feeder for Rajasthan destination conferences, weddings-adjacent luxury hospitality brand activations). | **Action:** Book Event Coverage Dates (`/industries/events`)<br>**Owner:** Production Coordinator |

---

### 3. Compact Offer Matrix & Buyer Opportunity Ranking

#### A. Offer Classification Matrix

| Capability (from Founder List) | Classification | Buyer Target | Site Placement | Commercial Rule |
|---|---|---|---|---|
| **Commercial Film & Brand Storytelling** *(Hotel films, institutional documentaries, factory/quarry films, campaign films)* | **Lead Offer** | Luxury Hotel Groups, Marble Exporters, Education Trusts, Agency Partners | `/` Hero + `/services#brand-films` + `/vault` | Fixed/staged production fee + usage/licensing clarity |
| **Commercial, Architecture & Catalogue Photography** *(Hotel interiors, fashion lookbooks, calibrated stone slabs, culinary editorial)* | **Lead Offer** | Hotel Marketing Teams, Fashion/Apparel, Marble/Stone Exporters, Architects | `/services#commercial-photography` + `/industries/*` | Shoot day rate + post/retouching per final plate |
| **Creative Direction, Scripting & Pre-Production** *(Treatments, moodboards, shotlists, casting, location recce)* | **Supporting Service** *(Bundled / Gateway)* | All direct brand clients + agency co-productions | Included inside Lead Offer pages + `/studio#process` | Paid discovery/treatment fee credited toward production or bundled into project fee |
| **Editorial Post-Production, Color Grading & Sound** *(Re-edits, regional cutdowns, Davinci grading, ProRes textless masters)* | **Supporting Service** | Existing film clients, agency partners | `/services#post-production` | Scoped per deliverable version + explicit `2` revision rounds |
| **Drone Cinematography & Aerial Mapping** *(Architectural establishing, resort scale, stone quarries, campus sites)* | **Supporting Service** | Hospitality, Real Estate, Stone/Mining, Education | Integrated into industry pages (not standalone hero card) | DGCA compliance / site clearance check required prior to booking |
| **Paid Campaign Production + Ad Management** *(Hotel/resort lead-gen reels + campaign execution)* | **Selective Add-On** | Resorts / independent properties wanting direct-booking growth | Dedicated anchor `/services#hotel-campaigns` + qualification gate | Must itemize **Production Fee**, **Management Fee**, and **Pass-Through Media Spend** separately |
| **Short-Form Reels Sprints** *(Multi-cut `9:16` asset banks)* | **Supporting Service / Entry Package** | Small hotels/boutique properties, D2C apparel, F&B | Small-property qualification path on `/services` & `/contact` | Fixed `1–2` shoot-day sprint with finite deliverable count — never open-ended daily social posting |
| **Jewellery Macro / Real Estate Pre-Launch / Calibrated Marble Slab Systems** | **Awaiting Proof** *(Active Priority Shoots)* | Jewellery houses, Property developers, Export stone houses | Marked `"Pilot / Custom Commission"` or gated until verified stills/cases publish | No fabricated lifts or borrowed stock; prioritize `1` controlled shoot each in Q1 |
| **Website Design, Digital Experiences & SEO Growth Services** | **Awaiting Proof -> De-emphasize / Remove from Primary Nav** | None actively pitched on main services until agency ships verified live web/SEO client case studies | **Remove standalone card from `/services`** (`www.3dotcreatives.in` itself fails core UX/SEO/media checks today) | Re-introduce only as partner referral or after shipping 2 verifiable digital client builds |

#### B. Buyer Opportunity Ranking (Qualitative Assessment — Avoid False Precision)

1. **Tier 1A — Luxury Hospitality & Heritage Resorts (Rajasthan -> Pan-India -> Selective UAE):** **Highest fit today.** Verified existing work (`Chandravilla`, `Chomu Palace`, `Alsisar Mahal`, `Badnore Haveli`, `Justa`, `Radisson` — pending `dtymagpoi` restore & permission confirmation), strong location advantage in Udaipur/Rajasthan (destination luxury belt), high ticket value, and direct agency/partner repeatability.
2. **Tier 1B — Marble Exporters & Industrial Architectural Materials (Udaipur / Kishangarh / Export Markets):** **Highest underserved differentiation.** `RK Marble` and `Prem Marble` give concrete quarry/factory proof; competitors in Rajasthan shoot generic showrooms or wedding-style montages. Once 1 calibrated **Slab & Veining Catalogue Pilot** is added, 3dotcreatives owns a defensible B2B export moat linking Udaipur/Kishangarh to UAE/US/EU specifiers.
3. **Tier 1C — Agency & Creative Production Partner Crew (Rajasthan Execution Arm):** **Fastest B2B repeatability with lowest acquisition cost.** Agencies in Mumbai, Delhi, Bangalore, and Dubai regularly need trustworthy crews on the ground in Rajasthan without agency-tier retainers.
4. **Tier 2 — Fashion/Apparel Lookbooks & Education Institutions:** **Proven capacity (`DivyaMatrika`, `Charvi`, `Shri Radhe`, `sss-campus-film`), seasonal repeats.** Needs clean catalogue hygiene (fixing mixed hospitality labels, removing dummy data).
5. **Tier 3 — Food/F&B, Live Events, Paid Resort Campaigns, Real Estate, Jewellery:** **Selective / Conditional.** Events & F&B succeed as scoped project sprints; Paid Resort Campaigns require strict unit-economic and client-reservation-SLA gating; Real Estate & Jewellery wait for 1 verified reference shoot each before heavy acquisition spend.

---

### 4. Parametric Unit Economics & Decision Formulas

> *Note: Exact internal studio crew rates, payroll, gear amortization, and historical retainers were not supplied (`Not verified — additional access required.`). All variables below use explicit formulas so Karanveer can plug in actual INR figures before locking website minimum-budget bands and form disqualifiers.*

#### Formula A — Production Commission Contribution Margin (Hospitality, Stone Catalogue, Fashion, Agency)

$$\text{Net Contribution} = P_{\text{fee}} - \left(C_{\text{crew}} + R_{\text{gear}} + T_{\text{logistics}} + E_{\text{post}} + r_{\text{extra}} \cdot E_{\text{rev}} + H_{\text{founder}} \cdot W_{\text{founder}} + O_{\text{overhead}}\right)$$

Where:
- $P_{\text{fee}}$ = Contracted Production Fee (INR/USD), **excluding** reimbursable travel/permits passed through at cost.
- $C_{\text{crew}}$ = On-set day rates (DOP, Director, AC, Gaffer, Grip, Stylist, Drone Pilot) $\times$ Shoot Days ($D_{\text{shoot}}$) + Prep/Travel Days ($0.5 \times D_{\text{travel}}$).
- $R_{\text{gear}}$ = Camera, cinema lenses, lighting grip, generator, color-checker calibration & drone rentals (external rental cost or internal depreciation reserve).
- $T_{\text{logistics}}$ = Udaipur-outstation transport, crew lodging, catering, location/archaeological/drone permits.
- $E_{\text{post}}$ = Editing, color grading, sound design, retouching hours $\times$ internal cost rate (increases sharply for multi-SKU stone slabs or multi-room hotel galleries).
- $r_{\text{extra}} \cdot E_{\text{rev}}$ = Uncapped revision overrun risk (explicit contract cap at $2$ rounds converts $r_{\text{extra}} > 2$ into paid change-orders).
- $H_{\text{founder}} \cdot W_{\text{founder}}$ = Founder direction, pre-pro calls, and client hand-holding hours $\times$ founder opportunity rate.
- **Target Studio Gross Margin Gate (Formula):** $\frac{\text{Net Contribution}}{P_{\text{fee}}} \ge M_{\min}$ (must cover non-billable pitch/business-development time and equipment reserve).

**Most Decision-Sensitive Missing Input (Production):**
- **Actual $H_{\text{founder}}$ per commission + true outstation/post hours ($E_{\text{post}}$) on multi-deliverable shoots.** Small all-inclusive retainers under-price founder time and uncapped revisions ($r_{\text{extra}}$), turning apparent revenue into negative contribution margin.
- **How this changes the website:** Forces `/contact` to display structured **Project Scope & Investment Brackets** and forces `/services` + case studies to explicitly specify **deliverable counts, shoot days, revision rounds (`2` rounds included), and licensing territory**—filtering out open-ended `"unlimited reels"` briefs automatically.

#### Formula B — Hospitality Content + Paid Campaign Engagement (Monthly / Quarterly)

$$\text{Total Client Outlay} = M_{\text{spend}} + F_{\text{mgmt}} + \frac{P_{\text{prod}}}{N_{\text{months}}}$$

$$\text{Studio Net Fee Income} = \left(F_{\text{mgmt}} - C_{\text{adops}} - H_{\text{acct}} \cdot W_{\text{founder}}\right) + \left(\frac{P_{\text{prod}} - C_{\text{prod}}}{N_{\text{months}}}\right)$$

Where:
- $M_{\text{spend}}$ = **Pass-Through Media Spend** paid directly from client's Meta/Google ad account (never counted in studio revenue).
- $F_{\text{mgmt}}$ = Monthly campaign strategy, media optimization, ad creative iteration & attribution reporting fee.
- $P_{\text{prod}} / N_{\text{months}}$ = Amortized quarterly shoot refresh cost ($N=3$ or $6$ months) minus production cost $C_{\text{prod}}$.
- $C_{\text{adops}}$ = Media buyer labor, landing/CRM tracking tooling, weekly QA checks.
- **Economic Viability Rule (Guardrail):** $\frac{F_{\text{mgmt}}}{M_{\text{spend}}}$ must remain credible for the hotel (typically management fees break down when $M_{\text{spend}}$ is too small for signal volume, e.g., when weekly paid clicks yield fewer than ~20–30 direct reservation inquiries, making CPA noisy and blaming the studio for reservation-desk failures).

**Most Decision-Sensitive Missing Input (Campaigns):**
- **Client's actual dedicated monthly $M_{\text{spend}}$, current ADR / average room booking value, OTA vs direct margin, and average lead-to-booking close rate at the hotel's front desk.** (None exist in repo; `hospitalityportfolio` Growth Calculator hardcodes invented `82%` cap & `35%` uplift; `restaurentportfolio` tags metrics `'DATA REQUIRED'`).
- **How this changes the website:** Prohibits putting unverified ROI calculators or `"₹2L in one day"` claims on the main site; separates **`#hotel-campaigns`** onto its own qualified section inside `/services` (requiring confirmed minimum monthly ad spend and a dedicated reservations handler before discovery call approval).

---

### 5. Resolved Consequential Architectural & Product Choices

| Decision Area | Options Considered | Selected Option | Evidence & Comparative Rationale | Named Trade-Off | What Would Reverse or Update This Choice |
|---|---|---|---|---|---|
| **1. External Satellite Portfolios (`5` `.vercel.app` sites)** | A) Keep all `5` live independently<br>B) Migrate curated proof onto `www.3dotcreatives.in` & retire/redirect satellites<br>C) Consolidate `4`, keep `EVNTR.LIVE` | **Option B (Consolidate into `www.3dotcreatives.in` over phased cutoff)** | Satellites contradict main brand: `Eventportfolio` invents team (`Arjun Menon`), `hospitalityportfolio` invents `"ESHORA"`, `restaurentportfolio` declares wrong canonical `3dotcreatives.com`, `educationalportfolio` retains `'919876543210'` in JS, `clothingportfolio` relies on WhatsApp-only submits + massive `14–18MB` raw files in git. Maintaining 6 codebases with a small crew guarantees rot (already visible via `401` `dtymagpoi` and `400` ImageKit links). **Action:** Extract working media URLs (`mrq87h9eg`, `dkgzikfwu`, `dm2cselvt`, `uereox6s`), verify permissions, consolidate into main `/industries/*` & `/vault/*`, then decommission satellites with `301` redirects (if domains/links warrant) or clean `noindex`/takedown after domain check. | Gives up ultra-niche disposable pitch URLs (`*.vercel.app`) that look bespoke on cold email. Countered by creating clean industry landing routes (`/industries/hospitality`, `/industries/stone`, `/industries/education`, etc.) on the canonical domain that actually pass Ahrefs/brand trust checks. | Reverse ONLY if an autonomous spin-off brand gets separate legal entity, verified dedicated team, and dedicated domain/ops budget (e.g., if Events actually staffs its own ops desk). |
| **2. Homepage Hero Media Architecture** | A) Heavy scroll-jacked `StoryCanvas` + autoplay full-bleed `MP4`s<br>B) Editorial high-res hero still + optional subtle ambient loop (`<= 4MB` MP4, click-for-audio showreel modal)<br>C) Text-only agency hero | **Option B (Fast painted hero still/poster -> progressive muted ambient reel `<= 4MB` on desktop + static crisp `next/image` on mobile/reduced-motion)** | Live `/` fails LCP/first impression with `0` media and `opacity: 0` text, while `educationalportfolio` and `shootnfreeze` show risks of gating headlines on `<video canplay>` or splash loaders. Benchmark leaders (`BUCK`, `Nexus`, `Codesign`) pair instant legible H1 + crisp poster frame with smooth playback. | Trades full-viewport uncropped auto-playing audio/storytelling theatrics for deterministic `< 1.8s` mobile paint, zero black-box loading flash, and clean visual contrast for crisp typography. | If analytics later verify >70% desktop fiber audience and an under-`2.5MB` H.265/AV1 showreel encodes cleanly without hurting mobile INP/LCP. |
| **3. Industry Pages & Geo Pages (`/industries/*`, `/locations/dubai`, `/locations/usa`)** | A) Keep 6 visible + 4 hidden + `/locations/dubai` & `usa`<br>B) Unify all proven/core industries on `/industries` + gate UAE/USA geo pages behind real local proof | **Option B** | Currently `/industries` hides `stone`, `food`, `events`, `education`; `/industries/stone` has `0` `<h1>` tags; uncommitted `/locations/dubai` & `/locations/usa` violate doorway-page standards (`LocalBusiness` schema without local offices, copy-pasted `"22+ Brands across GCC"` on USA page, `-9999px` hidden text, conflicting WhatsApp `917340045580`). Unverified geo pages destroy trust with UAE/US buyers. | Defers international city SEO capture (`Dubai`, `USA`) until real commissioned shoots exist in those regions. Instead communicates **`Available for commissions across India, UAE & international markets — Based in Udaipur / Nathdwara, Rajasthan`** cleanly on `/studio`, `/contact`, and `Organization` schema (`areaServed`). | Publish `/locations/uae` or `/locations/usa` ONLY when at least `2` delivered, permissioned regional case studies + regional logistics/visa notes can be shown transparently. |
| **4. WhatsApp vs Structured Enquiry Form** | A) Keep WhatsApp as main CTA everywhere<br>B) Remove WhatsApp completely<br>C) Primary CTA -> `/contact` structured brief form; WhatsApp as secondary utility link with source tracking | **Option C** | Serious B2B hotel groups, stone exporters, and agencies do not send multi-lakh RFPs over WhatsApp as a first step without seeing process and getting a formal confirmation. Also, WhatsApp clicks cannot verify downstream qualification (`FloatingWhatsApp.tsx`, broken `.services-cap-cta` mobile rules). Meanwhile regional Rajasthan/SMB owners still appreciate quick WhatsApp availability once they see scope. | Adds ~20 seconds of friction vs 1-tap WhatsApp for casual tire-kickers—which is a **positive filter** improving lead quality for the founder. | Adjust placement only if verified post-launch CRM tracking proves enterprise buyers convert meaningfully via scheduled WhatsApp Business API threads (currently unverified). |

---

## Section A. Executive Summary

### Current Reality (Synthesized from Codebase + Live Probes)
**3dotcreatives** possesses strong raw visual capability across luxury hospitality heritage properties, marble quarries/factories, ethnic fashion catalogues, and institutional campus films—backed by a modern Next.js `16.3.0` (`App Router`) + React `19` + Tailwind v4 stack and real hands-on crew members (`Karanveer Singh Khinchi`, `Pradhuman Singh`, `Preet Suthar`, `Hiyan Chauhan`, `Dev`).

However, **the live commercial website (`https://www.3dotcreatives.in/`) is currently non-functional for enterprise buyer conversion**:
1. **Severe Media Outage (`401` Failures):** `64` live assets hosted on `res.cloudinary.com/dtymagpoi` fail with **HTTP `401`**, wiping out visual proof across **Hospitality, Food, Events, Sports, `/studio`, and 12 `/vault` cards**.
2. **Broken First Impression & Mobile Layout:** The homepage opens to a blank black scroll-driven canvas (`0` `<img>`, `0` `<video>`, `opacity: 0` text); `/services` hides **every Enquire button on phones** via CSS (`display: none !important`); and `/vault`, `/services`, `/studio`, and `/contact` suffer from **`142px` horizontal mobile overflow**.
3. **Positioning & Credibility Drift:** Live routes conflict with uncommitted local files and five disconnected Vercel satellite portfolios—mixing unproven claims (`100+` vs `23+`, `₹2L` with missing data, `118%`/`32%` stats, unverified client logos), fake team names (`Eventportfolio`), and hidden `-9999px` doorway SEO blocks (`app/locations/*`).
4. **Silent Conversion Infrastructure:** Lead intake is split between raw WhatsApp links and an unvalidated client-side Formspree call (`moveeged`) with no PostgreSQL persistence, idempotency, email retry worker, or accessible error state.

### Rebuild Thesis
Shift from an **obscured creative art-experiment + fragmented side-projects** to an **evidence-led Commercial Production & Brand Experience Studio**:
- **Positioning:** *Visual-first commercial film, photography, and selective brand campaign production out of Udaipur, Rajasthan—serving luxury hospitality, architectural materials/marble exporters, consumer brands, education, and agency partners across India and selective international commissions.*
- **Architecture:** Single canonical source of truth (`https://www.3dotcreatives.in/`), working verified CDN delivery with zero `401` assets, fast scannable editorial proof, buyer-specific qualification paths, clean Next.js `16.3.0` App Router engineering, and resilient database-backed intake.

---

## Section B. Existing Website Audit & Consolidated Evidence Register

### 1. Consolidated Evidence Register

*(Repeated observations are consolidated under one Evidence ID and mapped to all affected routes.)*

| Evidence ID | URL / Repository Path | Inspection Date | Viewport / Tool | Observed Detail | Inference | Confidence | Affected URLs / Scope |
|---|---|---|---|---|---|---|---|
| **E01** | `live_probe.json` (`check_clouds.mjs`) / `lib/data/projects.ts` | 2026-12-04 | Node HTTP `HEAD` & `Range` (`bytes=0-63`), plus Chrome desktop | `64 / 64` unique URLs under `https://res.cloudinary.com/dtymagpoi/...` return **HTTP `401`** (`content-type: text/plain`). Browser logs `24` failed `401` image requests after homepage `Skip story` and `12` failed posters on `/vault`. By contrast, `hyycns4x` (`10`), `dkgzikfwu` (`11`), `uereox6s` (`28`), `dm2cselvt` (`HTTP 206`), and `ik.imagekit.io/mrq87h9eg` (`42` OK on `hospitalityportfolio`) serve clean `200/206`. | Cloudinary cloud `dtymagpoi` is deactivated, suspended, or locked; assets were partially re-uploaded to `dkgzikfwu`, `mrq87h9eg`, and `dm2cselvt` in satellites without updating main `projects.ts`. | **High (Verified)** | `/`, `/vault`, `/industries/hospitality`, `/industries/food`, `/industries/events`, `/studio`, `eventportfolio.vercel.app`, 12 `/vault/[slug]` pages |
| **E02** | `app/page.tsx`, `components/story/StoryCanvas.tsx`, `Scene01_Opening.tsx`, `Scene11_Work.tsx` vs `components/sections/*` | 2026-12-04 | Repo code + Live Chrome `1440×900` | `app/page.tsx` mounts only `<StoryCanvas />` (`700vh` sticky scene). Live viewport at `y=0` renders black box, `Skip story`, faint `"THE IDEA"`, `0` `<h1>`, `0` `<img>`, `0` `<video>`. `Scene01_Opening` computes `opacity: 0` at `progress=0`. `Scene11_Work` renders project cards as unclickable `<div>`s (`cursor: pointer`, zero `<Link>`). Seven modular homepage sections in `components/sections/*` are completely unmounted. | Intentional scroll narrative destroys above-the-fold clarity, breaks link navigation on cards, hides domain keywords from Googlebot's initial viewport/DOM paint, and abandons modular section work already built in repo. | **High (Verified)** | `https://www.3dotcreatives.in/` |
| **E03** | `app/globals.css`, `app/services/page.tsx`, `components/vault/VaultClient.tsx`, `components/contact/ContactForm.tsx` | 2026-12-04 | Repo code + Live Chrome `390×844` mobile | **Four systemic mobile/UX defects:** (1) **`142px` horizontal overflow** on mobile (`H1` shifts `x: 20 -> -122`; `"Stone"` filter right edge reaches `397.84px > 390px`); (2) `.services-cap-cta { display: none !important; }` hides all `5` Enquire buttons below `767px` with no replacement (`0` visible Enquire buttons on `/services`); (3) `.footer-nav-cols` CSS media query fails because `Footer.tsx` omits class name on inline `repeat(3, max-content)` grid; (4) `ContactForm.tsx` uses `10px` `rgba(255,255,255,0.3)` labels without `htmlFor`/`id` bindings and renders details before form on mobile (`y=475.8px` vs `y=745.8px`). | Mobile users—including hotel GMs and founders opening links from LinkedIn/WhatsApp—experience clipped horizontal layouts and dead/missing CTAs on `/services`. | **High (Verified)** | `/vault`, `/services`, `/studio`, `/contact`, all mobile routes sharing `Footer.tsx` & `globals.css` |
| **E04** | `components/navigation/Navbar.tsx`, `app/globals.css`, `components/search/SearchOverlay.tsx`, `components/ui/CustomCursor.tsx` | 2026-12-04 | Repo code + Live Chrome `1440×900` & `390×844` | (1) Header lists `Work`, `Services`, `Studio`, `Contact` — omitting `Industries` and any visible Search icon (`SearchOverlay` is `⌘K`-only); (2) `overDark = !scrolled && isHomepage` leaves dark ink navbar over dark `--color-void` on `/contact`; (3) Mobile drawer stays mounted with `opacity: 0, pointerEvents: "none"`, lacking `inert`, `hidden`, `Escape` handler, or focus restoration; close button renders as blank cream circle; (4) `@media (pointer: fine) { html, * { cursor: none !important; } }` suppresses system cursor globally. | Compromises keyboard accessibility (WCAG 2.1 focus/visibility), hides the studio's primary industry architecture, and breaks nav contrast on `/contact`. | **High (Verified)** | Global shell across all `www.3dotcreatives.in` routes |
| **E05** | `app/layout.tsx` + 13 sub-pages (`services`, `studio`, `industries/*`, `journal`, `lab`, `legal/*`, `locations/*`, `not-found.tsx`) | 2026-12-04 | Repo code + Live Chrome DOM check | `RootLayout` already wraps `{children}` in `<main id="main-content">`, while 13 page components also return an inner `<main>`, generating **nested `<main>` landmarks**. Separately, `app/industries/stone/page.tsx` + `StoneJourney.tsx` contain **`0` `<h1>` elements** (`h2` only), and desktop displays `"LIMESTONE + HEAT + TIME = MARBLE"` colliding visually with vertical `"SCROLL"`. | Invalid HTML5 landmark hierarchy confuses screen readers and accessibility audits; missing `<h1>` weakens Stone search relevance. | **High (Verified)** | `/services`, `/studio`, `/industries`, `/industries/*`, `/journal`, `/lab`, `/legal/*`, `not-found.tsx` |
| **E06** | `lib/data/projects.ts` + `app/vault/[slug]/page.tsx` + `components/vault/CaseStudyMedia.tsx` + `VaultClient.tsx` | 2026-12-04 | Repo code (`projects.ts` 1–1050) + Live XML `sitemap.xml` | `PROJECTS` has **24 array objects / 21 unique slugs**: `sakhdi-restaurant`, `kota-event-coverage`, and `boost-culture-event` each appear **twice with identical `id` and `slug`**; `shakeplus-sports` and `shake-plus` duplicate identical Cloudinary assets (`shakeplus01_jr9zpk`..`05`). `sitemap.ts` fails to deduplicate slugs (`41` `<loc>`, `38` unique). `VaultClient` filters only `8` categories (omitting `realestate`, `jewellery`) and hides titles/`"VIEW →"` until hover (`opacity: hovered ? 1 : 0`). On `/vault/[slug]`, `<video autoPlay>` in hero plays **simultaneously** with a second `<video autoPlay>` of the exact same MP4 immediately below in `CaseStudyMedia`, while `<details>` renders `"Project Metadata (AI Search)"` duplicating specs. | Inflates portfolio counts artificially (`24` vs `21` vs `19` distinct shoots), duplicates sitemap URLs, hides case identity on touch screens, and wastes mobile bandwidth with dual simultaneous MP4 streams. | **High (Verified)** | `/vault`, `/vault/[slug]`, `/sitemap.xml`, `Scene11_Work.tsx` |
| **E07** | Live `robots.txt`, `sitemap.xml`, `lib/utils/seo.ts` (`HEAD` vs uncommitted), `next.config.ts` | 2026-12-04 | HTTP headers & source diff | **Live mismatch (`HEAD`):** `307` redirects `3dotcreatives.in/*` -> `www.3dotcreatives.in/*`, yet live `robots.txt` declares `Host: https://3dotcreatives.in`, `Sitemap: https://3dotcreatives.in/sitemap.xml`, and `Disallow: /_next/` + `Disallow: /studio/`. Live `seo.ts` unconditionally appends `— 3dotcreatives`, causing double suffixes (`3dotcreatives — We make ideas visible — 3dotcreatives`). `sitemap.xml` stamps runtime `new Date()` on every request and misses `/locations/*` (uncommitted `app/locations/*` returns `404` live). `serviceSchema` hardcodes apex domain. Uncommitted edits fix double title & `robots.txt` disallows, **but have not been deployed**. | Blocking `/_next/` starves Googlebot CSS/JS rendering, blocking `/studio/` hides founder/studio entity authority, apex mismatch forces unnecessary `307` canonical hop, and duplicated brand titles cut SERP clarity. | **High (Verified)** | Global SEO / Indexing (`robots.txt`, `sitemap.xml`, `<title>`) |
| **E08** | `app/studio/page.tsx`, `app/industries/page.tsx`, `app/industries/[industry]/page.tsx`, `app/industries/stone/page.tsx`, `components/sections/LogoStrip.tsx`, `app/locations/*` | 2026-12-04 | Repo source + Live HTML | **Contradictions & unverified claims:** Studio claims `"100+"` productions vs `FeaturedWork` `"23"` vs `PROJECTS` `21` unique / `19` distinct; `/industries` lists `6` industries (omits `stone`, `food` projects despite `Sakhdi`/`ShakePlus`, `events`, `education`), misclassifies fashion client `"Shri Radhe Boutique"` under Hospitality, and lists `"KALJO"`, `"Lords Hotels"`, `"Srijanam Interiors"`, `"Kamal Chawk"` without matching Vault projects (`LogoStrip` adds `"Fairmont Udaipur"`). `[industry]/page.tsx` Real Estate FAQ asserts `"118% more online views and sell 32% faster"` without citation. `StoneJourney.tsx` disparages showroom/slab photography. Uncommitted `app/locations/dubai` & `usa` both print `<p style={{ position: "absolute", left: "-9999px" }}>` hidden SEO spam, use alternate phone `917340045580`, cite unverified pricing (`₹1,50,000`/`$1,800`), and copy-paste `"22+ Brands across GCC"` onto `/locations/usa` with `LocalBusiness` schema despite no local offices. HQ fluctuates (`Udaipur` vs `Nathdwara`). | Destroys diligence trust for corporate buyers and triggers Google doorway/hidden-text spam flags if uncommitted `/locations/*` are deployed. | **High (Verified)** | `/studio`, `/industries`, `/industries/[industry]`, `/industries/stone`, `/locations/dubai`, `/locations/usa` |
| **E09** | `app/legal/privacy-policy/page.tsx`, `app/legal/terms/page.tsx`, `app/journal/page.tsx`, `app/lab/page.tsx` | 2026-12-04 | Repo code + Live HTTP `200` | `/journal` (`4` placeholder cards `"Published soon"`) and `/lab` (`"In progress"`) return HTTP `200` live with empty placeholders (`Journal` still says `"Why we only work in 6 industries"`). `/legal/privacy-policy` and `/legal/terms` omit disclosure of Formspree (`moveeged`/`mgobzzoe`), Vercel Analytics, Cloudinary/ImageKit, and explicit retention periods (dated `"September 2026"`, Nathdwara address). Uncommitted `Footer` & `sitemap.ts` drop `/journal` & `/lab` without adding redirects. | Thin `"Coming Soon"` `200` pages weaken site quality signals; missing processor & retention terms leave compliance gaps under India DPDP Act 2023 / EU GDPR when soliciting UAE/US/EU buyers. | **High (Verified)** | `/journal`, `/lab`, `/legal/privacy-policy`, `/legal/terms` |
| **X01–X05** | 5 Satellite Properties & Local Repos (`hospitalityportfolio`, `clothingportfolio`, `Eventportfolio`, `restaurentportfolio`, `educational portfolio`) | 2026-12-04 | HTTP probe + Repo files (`X05` also headless browser on `educationalportfolio-ten.vercel.app`) | **X01 `hospitalityportfolio.vercel.app` (`200`):** HTML serves `42` working ImageKit/Cloudinary links (`mrq87h9eg` + `dkgzikfwu`), H1 `"We don't create content. We create desire."`, local preloader stalls `2.2s` (`4s` script), pitches unverified `"ESHORA"`, unverified metrics (`340%`, `20+ Properties`, `500+ Assets`, `10M+ Views`, `Why Luxury Hotels Lose ₹40 Lakhs`), speculative Growth Calculator (`82%` cap / `35%` lift), Formspree `mgobzzoe` + `the3dotcreatives@gmail.com`.<br>**X02 `clothingportfolio.vercel.app` (`200`):** Bundles `FairmontCaseStudy` + quote inside clothing codebase (local `public/visuals/*.jpg` raw sizes up to `18.8MB`), `check_clouds` caught ImageKit `400` on `DJI_20260709175857_0010_D.JPG`, WhatsApp-only contact submission (`917296902012`), established `2026`.<br>**X03 `eventportfolio.vercel.app` (`200`):** Rebranded as `EVNTR.LIVE` (`evntrlive3dot@gmail.com`), fictional crew (`Arjun Menon`, `Priya Sharma`, `Kael Rodriguez`, `Zara Khan`), placeholder project names (`Voice of the People`, `Midnight Frequencies`), `6` live `dtymagpoi` `401` videos, `19.9–28.5MB` raw JPEGs in repo.<br>**X04 `restaurentportfolio.vercel.app` (`200`):** Minimal CSR SPA shell (`1,653` bytes, `<div id="root">`), migrated `dm2cselvt` (`HTTP 206`) + ImageKit, declares **wrong domain `3dotcreatives.com`** in SEO canonical tags, gates H1 reveal on video `canplay`, showcases `"₹2,00,000 in one day"` where `caseStudies.ts` literally marks baseline/reach/handle `'DATA REQUIRED'`.<br>**X05 `educationalportfolio-ten.vercel.app` (`200` + Browser Verified):** Desktop renders `"We Build How Brands and Institutions Are Perceived."` (`10/13` `uereox6s` media OK, `0` `401`s), desktop H1 top clipped behind fixed navbar (`y = -76.16px`), mobile hero text pushed out, `formCount: 0`, source JS `portfolio.js` / `cloudinary.js` still contain `'919876543210'` dummy WhatsApp + Vimeo/Unsplash URLs while `ContactPage.jsx` uses `mgobzzoe`. | **No unified multi-site discipline.** Unverified metrics, fictional people, wrong TLDs, huge source assets, and split Formspree IDs (`moveeged` vs `mgobzzoe` vs WhatsApp-only) leak credibility and trap `42+` working hospitality/F&B assets outside main Vault. | **High (Verified)** | All `5` external `.vercel.app` URLs |
| **R01** | `package.json`, `next.config.ts`, `app/api/` | 2026-12-04 | Repo code inspection | `package.json` bundles unused `@sanity/client`, `next-sanity`, `@sanity/image-url`, `@supabase/supabase-js`, `react-hook-form`, `zod`, `@hookform/resolvers`, `lucide-react`, `phosphor-react`. Zero `app/api/` routes exist (`ContactForm` calls external Formspree directly). Zero `redirects()` exist in `next.config.ts`. | Existing repo already has Postgres/Supabase + Zod + React Hook Form packages available for Phase-1 intake or unused dependency cleanup—reducing rebuild time to days, not months. | **High (Verified)** | Repo infrastructure (`d:\3dotcreatives`) |

---

### 2. Discovered vs. Inspected URL Reconciliation

| Category | Count | Details & Reconciliation Status |
|---|---|---|
| **Canonical Host Behavior** | 1 pair | `https://3dotcreatives.in/` & `https://3dotcreatives.in/vault` return **HTTP `307`** (`Location: https://www.3dotcreatives.in/...`, `Server: Vercel`). Live canonical serving domain is `www`. |
| **Live `sitemap.xml` Entries** | 41 `<loc>` / 38 unique | Includes `/` + 16 top-level/industry/legal pages + 21 unique `/vault/[slug]` routes, minus **`3` duplicates** (`sakhdi-restaurant`, `kota-event-coverage`, `boost-culture-event` repeated `2×`). |
| **Probed Main-Site URLs** | 43 total | `40` returned **HTTP `200`** (`/`, `/vault`, `/industries`, `9` `/industries/*`, `/services`, `/studio`, `/contact`, `/journal`, `/lab`, `2` `/legal/*`, `21` unique `/vault/[slug]`). `3` returned **HTTP `404`** (`/locations/dubai`, `/locations/usa`, `/nonexistent-page-test-404`). |
| **Live `robots.txt` Blocked Paths** | 4 `Disallow` rules | Blocks `/api/`, `/admin/`, `/_next/`, `/studio/` while referencing apex `Host: https://3dotcreatives.in` and `Sitemap: https://3dotcreatives.in/sitemap.xml`. |
| **Uncommitted Local Repo Delta** | 19 modified + 2 untracked | Local repo modifies `robots.ts` (removes `/_next/` & `/studio/` blocks, switches to `www`), `sitemap.ts` (removes `/journal` & `/lab`, switches to `www`, adds `/locations/dubai` & `usa`, still fails to deduplicate `PROJECTS`), `Footer.tsx`, `seo.ts`, `ContactForm.tsx`, etc., plus untracked `app/locations/dubai|usa` and `public/cinema-camera.jpg`. **None deployed live.** |
| **External Satellites** | 5 apps / 8 probed URLs | All `8` URLs returned **HTTP `200`** (`hospitalityportfolio.vercel.app/`, `clothingportfolio.vercel.app/` + `/work` + `/contact` + `/founder`, `eventportfolio.vercel.app/`, `restaurentportfolio.vercel.app/`, `educationalportfolio-ten.vercel.app/`). |
| **HTTP Media Audit** | 157 unique assets | **`93` OK (`200`/`206`), `64` FAIL (`401` on `dtymagpoi`)**. One additional ImageKit URL inside `clothingportfolio` (`DJI_20260709175857_0010_D.JPG` without `tr=`) returned `400` in targeted cloud check. |

---

### 3. Page-by-Page Audit (Live + Repo)

*(Covers every URL against all 8 evaluation dimensions: Page Name/URL, First-Impression, Design/UI/UX, Messaging/Copy, SEO, Media/Visual, Conversion/CTA, Priority Fix.)*

#### 1. Homepage — `https://www.3dotcreatives.in/` (`app/page.tsx`)
- **First-Impression:** Broken/obscured. Renders near-black viewport at `y=0` with tiny header (`Work Services Studio Contact`), `Skip story`, and faint `"THE IDEA"` (`opacity: 0` fade-in logic in `Scene01_Opening`). Zero media or clear offer visible without scrolling/skipping.
- **Design/UI/UX:** `700vh` scroll-jacked `StoryCanvas` traps scanning; `Scene11_Work` renders visual cards with `cursor: pointer` that aren't even links; `CustomCursor` hides OS mouse (`cursor: none !important`). Meanwhile `components/sections/*` sit completely unused.
- **Messaging/Copy:** Abstract studio manifesto (`"THE IDEA"` ... `"THERE'S ALWAYS ANOTHER IDEA."`) gives zero answers on buyer types, industries, locations, or commercial deliverables.
- **SEO:** `h1s: []` in initial HTML (`live_probe.json`), double brand suffix in live `<title>` (`3dotcreatives — We make ideas visible — 3dotcreatives`), apex `robots.txt` blocking `/_next/` CSS/JS.
- **Media/Visual:** `0` `<img>` and `0` `<video>` on load; post-skip `"THE WORK"` scene exhibits empty frames (`src=""`) + `24` console `401` requests (`dtymagpoi`).
- **Conversion/CTA:** Ends `700vh` down (`Scene13_CTA`); zero industry routing or buyer qualification above the fold.
- **Priority Fix:** **P0.** Replace `<StoryCanvas />` on `/` with a high-contrast editorial homepage: immediate crisp `<h1>`, one clean working hero visual/reel, clickable curated Vault highlights, Buyer Path cards, and explicit production CTA.

#### 2. Creative Vault — `/vault` & Case Pages `/vault/[slug]` (`VaultClient.tsx`, `app/vault/[slug]/page.tsx`, `CaseStudyMedia.tsx`)
- **First-Impression:** Header (`"Every production. Every frame."`) sets studio tone cleanly on desktop, but **12 of 20 tested live posters fail `401`** and mobile clips `142px` off-screen (`"Stone"` filter pill right edge reaches `397.84px`).
- **Design/UI/UX:** `VaultClient` hides card titles, client names, and `"VIEW →"` until hover (`opacity: hovered ? 1 : 0`) — leaving touch/mobile users staring at unlabeled boxes. Only `8` filter pills exist (`realestate` & `jewellery` omitted). `3`-column rows fail mobile collapse because `.vault-art` class isn't applied in JSX. On `/vault/[slug]`, two identical `autoPlay` `<video>` tags play simultaneously back-to-back, and a `"Project Metadata (AI Search)"` `<details>` block clutters client view.
- **Messaging/Copy:** `projects.ts` mixes verified scope with unsubstantiated outcomes (`"Direct booking inquiries increased significantly"`, `"500K organic views"`, `"3x average reach"`). Mislabels collections (`ShakePlus` duplicated under Sports & generic slug; `sakhdi-restaurant`, `kota-event-coverage`, `boost-culture-event` repeated `2×`).
- **SEO:** Live `sitemap.xml` includes `3` duplicate `<loc>` entries; double brand suffix live; schema embeds unverified `geoQA.outcome`.
- **Media/Visual:** `12` unique `dtymagpoi` card posters/videos broken on `/vault`; `Prem Marble`, `RK Marble` (`hyycns4x`), `DivyaMatrika`/`Charvi`/`Shri Radhe` (`dkgzikfwu`), and `SSS Campus` (`uereox6s`) load `200`, though Stone cases rely only on MP4 `so_` timestamp frame grabs instead of shot stills.
- **Conversion/CTA:** Bottom CTA only asks generic next step; lacks buyer-specific CTAs (e.g., Hotel Commission Estimate vs Marble Slab Pilot).
- **Priority Fix:** **P0/P1.** Deduplicate `projects.ts` (`24` -> `19` unique shoots), swap `dtymagpoi` assets to working verified CDNs, display permanent titles/tags on cards without hover-hiding, fix `<390px` horizontal pill wrapping, remove duplicate hero/media autoplay player, and sanitize outcomes into verified deliverables or flagged gaps.

#### 3. Industries Hub & Dynamic/Static Sectors — `/industries`, `/industries/[industry]`, `/industries/{stone,food,events,education}`
- **First-Impression:** Strong sector headlines on individual pages (`Hospitality`, `Fashion`, `Stone`), yet structural incoherence across routes: `/industries` only links **6** sectors while **4 dedicated static routes** (`stone`, `food`, `events`, `education`) sit orphaned outside the hub!
- **Design/UI/UX:** `/industries/stone` (`StoneJourney.tsx`) pins scroll for `500vh` and overlays vertical `"SCROLL"` text directly across `"LIMESTONE + HEAT + TIME = MARBLE"`. `Education` applies blue pill borders over a dark green surface. Nested `<main>` across all `11` routes.
- **Messaging/Copy:**
  - `/industries`: Misclassifies `"Shri Radhe Boutique"` under Hospitality clients; lists `"KALJO"`, `"Lords Hotels"`, `"Srijanam Interiors"`, `"Kamal Chawk"` without matching verified cases; leaves Food `"Building portfolio"` despite `Sakhdi` & `ShakePlus`.
  - `/industries/[industry]`: Real Estate FAQ fabricates `"118% more online views and sell 32% faster"`; Hospitality claims `"measured increases in direct inquiry rates"`; Sports cites `"Sony A9 III"` without verified shoot linkage.
  - `/industries/stone`: Copy sabotages buyer needs (*"We don't walk into a showroom and photograph slabs... An international buyer doesn't want to see polished marble against a white background"*) — directly alienating export catalogue buyers!
- **SEO:** `/industries/stone` has **`0` `<h1>` elements** live. Unlinked hub leaves static sector pages orphaned in internal navigation (`Navbar` omits `Industries` altogether).
- **Media/Visual:** `/industries/hospitality` fails `7` `dtymagpoi` posters (`401`); `/industries/food` fails `26` `dtymagpoi` assets (`401`); `/industries/events` fails `10` `dtymagpoi` assets (`401`). `/industries/education` (`28` assets on `uereox6s`) and `/industries/stone` (`2` films on `hyycns4x`) return `200`.
- **Conversion/CTA:** `[industry]/page.tsx` funnels all enquiries to raw `wa.me/917296902012`.
- **Priority Fix:** **P0/P1.** Put all core active verticals cleanly on `/industries` and `Navbar`; distinguish proven sectors from `Awaiting Proof` (`Real Estate`, `Jewellery`); rewrite Stone copy to champion **both** Quarry/Process Film and Calibrated Export Slab Stills; restore `<h1>` on `/industries/stone`; replace unverified stats and WhatsApp-only CTAs.

#### 4. Services — `/services` (`app/services/page.tsx`)
- **First-Impression:** Clean monochrome editorial grid on desktop (`"What we build. How we do it."`).
- **Design/UI/UX:** **Catastrophic mobile failure:** CSS `.services-cap-cta { display: none !important; }` removes all `5` `"Enquire"` buttons below `767px`, plus `142px` horizontal overflow. Nested `<main>`.
- **Messaging/Copy:** Presents standalone `"Website Design"` without any portfolio proof; groups social/paid/brand/production flatly without isolating Production-Only commissions from Hotel Paid Campaigns or Agency execution.
- **SEO:** `serviceSchema` hardcodes apex `https://3dotcreatives.in`; live double `<title>` suffix.
- **Media/Visual:** Text-driven layout (zero broken images inside `/services`, though offers lack visual sample pairing).
- **Conversion/CTA:** On desktop, every button routes solely to `wa.me/917296902012`; on mobile, **zero CTAs appear**.
- **Priority Fix:** **P0.** Re-architect into clear tiers (Lead Production Offers, Selective Hotel Campaign Add-On with spend/fee split, Agency Crew Estimates, Supporting Post/Direction; remove unverified Web Design), restore visible mobile CTAs linking to `/contact?service=...`, fix overflow.

#### 5. Studio / About — `/studio` (`app/studio/page.tsx`)
- **First-Impression:** Live hero box prints broken `alt` text over an empty frame because the hero portrait/studio image on `dtymagpoi` fails with `401`.
- **Design/UI/UX:** Nested `<main>`, `142px` mobile overflow.
- **Messaging/Copy:** Lists real crew (`Karanveer Singh Khinchi`, `Pradhuman Singh`, `Preet Suthar`, `Hiyan Chauhan`, `Dev`), which is a major trust asset—yet embeds unverified `"100+"` productions and `"8"` industries while `Footer` links to live `Nathdwara` vs `Udaipur` discrepancies.
- **SEO:** Live `robots.txt` explicitly executes `Disallow: /studio/`! Thus Googlebot is blocked from crawling the founder/team page. Schema uses apex domain.
- **Media/Visual:** Hero `1/1` asset fails `401`.
- **Conversion/CTA:** Generic contact prompt; lacks agency partner credentials or explicit geographic logistics note (`Udaipur / Nathdwara base -> Pan-India, UAE & global commissions`).
- **Priority Fix:** **P0/P1.** Unblock `/studio/` in deployed `robots.txt`; fix `401` studio/BTS imagery; reconcile `Udaipur` vs `Nathdwara` wording; replace `"100+"` with verified delivery milestones or honest studio narrative.

#### 6. Contact — `/contact` (`app/contact/page.tsx`, `ContactForm.tsx`)
- **First-Impression:** High visual tension ruined by contrast defects: dark `#080808` (`--color-void`) backdrop forces `Navbar` links (styled for light bg unless `isHomepage`) into dark-on-dark illegibility!
- **Design/UI/UX:** On mobile (`390×844`), WhatsApp/email details stack above the form (`y=475.8px` vs `y=745.8px`). Form labels (`10px`, `rgba(255,255,255,0.3)`) fail WCAG contrast (`< 2.5:1`) and lack `<label htmlFor>`/`id` accessibility. `142px` horizontal overflow.
- **Messaging/Copy:** Missing budget band guidance, timeline selector, buyer-type routing, response-SLA expectation, and asset usage clarification.
- **SEO:** Clean title (`Contact — 3dotcreatives`, unaffected by double-suffix only on this route live because of override), canonical needs `www`.
- **Media/Visual:** Typographic page; cursor hidden by `CustomCursor`.
- **Conversion/CTA:** Direct client-side `POST` to `https://formspree.io/f/moveeged` (`noValidate` missing? browser native or silent network catch—zero backend validation, zero receipt ID, zero retry outbox, zero small-property scoping).
- **Priority Fix:** **P0.** Put form first above phone fold, raise label size to `13–14px` at `>= 4.5:1` contrast with proper `<label htmlFor>`, fix `Navbar` `theme="dark"` prop, and migrate submission to transactional `POST /api/enquiries`.

#### 7. Journal, Lab, Legal & Untracked Locations (`/journal`, `/lab`, `/legal/*`, `/locations/*`)
- `/journal` & `/lab`: Return HTTP `200` empty `"Coming Soon"` / `"Published soon"` placeholders; `/journal` contradicts site industry count (`"6 industries"`). **Action:** `noindex` or remove (`301` -> `/studio` or `/vault`) until real technical/production essays exist; **already dropped in uncommitted `Footer`/`sitemap.ts`**.
- `/legal/privacy-policy` & `/legal/terms`: Nested `<main>`, dated `"September 2026"`, zero mention of Formspree, Vercel Analytics, Postgres/email processors, or data retention windows. **Action:** Update entity & data-processor disclosures cleanly at launch.
- `/locations/dubai` & `/locations/usa` (uncommitted local, `404` live): Contain `<p style={{ position: "absolute", left: "-9999px" }}>` SEO spam text, contradictory phone `917340045580`, unverified rates (`₹1,50,000` / `$1,800`), copy-pasted `"22+ Brands across GCC"` on `/locations/usa`, and false `LocalBusiness` schema. **Action: Do NOT deploy.** Delete untracked `app/locations/` prior to launch.

#### 8. External Vercel Satellites (`5` Satellite Repositories & Live Deployments)

| Satellite URL & Repo | Live Status | Key Code/Content Observations | Broken / Risky Claims | Disposition Plan |
|---|---|---|---|---|
| `https://hospitalityportfolio.vercel.app/` (`hospitalityportfolio - Copy/`) | HTTP `200` (HTML probe) | `42` working live image/embed links (`ik.imagekit.io/mrq87h9eg` + `dkgzikfwu`). Preloader stalls page scrolling (`2.2s` local / `4s` script). Formspree `mgobzzoe` (`team@3dotcreatives.in`, `the3dotcreatives@gmail.com`). | Promotes unverified `"ESHORA"`, unverified `"340% Engagement"`, `"20+ Properties"`, `"500+ Assets"`, `"10M+ Views"`, `"200% Badnore"`, `"Lose ₹40 Lakhs"`; hardcoded speculative Growth Calculator (`82%` cap / `35%` uplift); local repo has `dtymagpoi` refs. | **Extract verified `mrq87h9eg` & `dkgzikfwu` media URLs into main Vault/Hospitality (`client permission permitting`), then decommission/noindex.** |
| `https://clothingportfolio.vercel.app/` (`clothingportfolio/`) | HTTP `200` across `/`, `/work`, `/contact`, `/founder` | Reuses `dkgzikfwu` player embed cleanly. Bundles `FairmontCaseStudy` (`Fairmont Udaipur` quote + hospitality drone shot) inside a fashion repo. | ImageKit `DJI_20260709175857_0010_D.JPG` returned `400` (`check_clouds`); WhatsApp-only form (`wa.me/917296902012`); local `public/visuals/photo-08.jpg` (`18.8MB`), `photo-09.jpg` (`15.0MB`), `photo-02.jpg` (`14.3MB`); established `"2026"` contradicts studio narrative. | **Merge valid fashion case credits (`DivyaMatrika`, `Charvi`, `Shri Radhe`) into `/industries/fashion`; verify or remove Fairmont material; decommission.** |
| `https://eventportfolio.vercel.app/` (`Eventportfolio/`) | HTTP `200` (HTML probe) | Rebranded as `EVNTR.LIVE` (`evntrlive3dot@gmail.com`, `team@3dotcreatives.in`, WhatsApp `917296902012`). | **`6` live `dtymagpoi` videos fail `401`**; fabricates team roster (`Arjun Menon`, `Priya Sharma`, `Kael Rodriguez`, `Zara Khan`) and placeholder projects (`Voice of the People`, `Midnight Frequencies`); ships `19.9–28.5MB` JPEGs locally. | **Decommission immediately (`noindex` / delete Vercel deployment).** Keep real Kota/Boost event credits under `3dotcreatives.in/industries/events`. |
| `https://restaurentportfolio.vercel.app/` (`restaurentportfolio/`) | HTTP `200` (`1,653` B CSR shell) | Uses working `dm2cselvt` (`HTTP 206`) & `ik.imagekit.io/h6dbnznrl` media (`206`). React SPA (`<div id="root">`). | Meta canonical hardcodes **wrong domain `3dotcreatives.com`**; WhatsApp-only CTA; H1 waits on `<video canplay>`; headlines `"₹2,00,000 in one day"` where local `caseStudies.ts` literally flags baseline/reach/handle `'DATA REQUIRED'`. | **Salvage working `dm2cselvt`/`h6dbnznrl` culinary/beverage footage for `/industries/food` (`Sakhdi`, `ShakePlus`), then decommission.** |
| `https://educationalportfolio-ten.vercel.app/` (`educational portfolio/`) | HTTP `200` + **Browser Verified** | Live renders `"We Build How Brands and Institutions Are Perceived."`, `10/13` `uereox6s` media working (`0` `401`s). `ContactPage.jsx` uses `mgobzzoe` + `the3dotcreatives@gmail.com`. | Desktop H1 top clips (`y = -76.16px`) behind fixed navbar; mobile H1/CTAs scrolled above/off fold; `formCount: 0` on landing route; repo `portfolio.js`/`cloudinary.js` retain dummy `'919876543210'` WhatsApp + stock Vimeo/Unsplash. | **Consolidate `uereox6s` campus case proof into `www.3dotcreatives.in/industries/education` + `/vault/sss-campus-film`, then decommission.** |

---

## Section C. Competitor Benchmarking (`16` Host-Verified Studios)

### Inspection Scope & Access Shortfalls
Out of `18` target external benchmark studios probed via Node HTTP (`benchmarks.json`), **`16` distinct studios** loaded cleanly and were verified via live headless browser (`ec7e7786` and `6c6b1873`, host-verified in `BROWSER_HOST_FACTS`) across `/`, `/work` (or discipline portfolio), and `/contact`:
- **Excluded during HTTP gate (`2`):** `futuredeluxe.com` returned Cloudflare HTTP `520`; `alexjeffriesphotographygroup.com` failed Node fetch TLS/network resolution.
- **Runtime / Client-Side Shortfalls Observed & Recorded:**
  - *Psyop* (`psyop.com/work/`): SSR menu loaded (`Categories` + `Tags`), but Nuxt SPA canvas stalled empty on timeout and flashed Cloudflare `[email protected]` protection.
  - *B-Reel* (`b-reel.com`): Hero/archive (`23,542px` long) loaded slowly (`10s` reload timeout) with non-functional top menu button in mobile/test viewport.
  - *Jack Hardy* (`jackhardy.co.uk/hotel-photography`): Portfolio gallery (`~500` images) timed out initial wait, mobile menu hit `ELEMENT_NOT_VISIBLE`, console surfaced suspended `Alli AI` script error.
  - *NH1Design* (`nh1design.com/project/tetr`): Case study loaded header + structure (`157` imgs / `11` vids), timed out heavy body scroll container; *MN Photography* (`mnphotography.in/`): home slider hit `/_next/image` HTTP `400` + `ChunkLoadError` black box, and `/contact-us` Fillout third-party embed failed (`0` rendered form inputs); *Shoot 'n' Freeze* (`shootnfreeze.com`): splash screen loader + blank contact map widget; *ManvsMachine* (`/info` URL returned `404` directly—handled via overlay drawer; `OneTrust` banner covered `~35%` of mobile screen).

### 16-Studio Benchmark Comparison Table

*(Observed features reflect live HTTP & browser state on `2026-12-04`; interpretive takeaways in column 6 translate lessons for 3dotcreatives' team size and budget.)*

| Website | Strength | Best UX Feature | Best Visual Feature | Business Strategy | What 3dotcreatives Can Learn |
|---|---|---|---|---|---|
| **ManvsMachine** (`mvsm.com/work`, drawer `Info`, `/contact` `404`) | World-class motion craft reputation; ultra-lean top bar (`Work`, `Info`) | Slide-over `Info` drawer keeping portfolio context without route disruption *(though direct `/info` 404 is a bug to avoid)* | Edge-to-edge full-bleed reel cards with crisp spatial rhythm *(avoid their bright-white H1 contrast bug & bulky OneTrust mobile cookie banner)* | Representation-led high-ticket global commercials (`enquiries@`, `Friend London`, `One of Ones`) rather than open SMB forms | **Keep navigation minimal (`<=5` top items)** and route partner/agency credits prominently; **unlike MvsM, keep real `/studio` and `/contact` URLs returning `200`** because regional/hotel buyers expect direct intake forms. |
| **B-Reel** (`b-reel.com/`, single-page `23,542px`, `/contact` `404`) | Deep archive breadth across campaigns & digital experiences | Chronological all-in-one visual scroll showcase showing sustained studio longevity | High-contrast monochrome editorial typography framing vibrant campaign thumbnails | Creative + tech hybrid positioning (`newbiz@b-reel.com` direct business email) | Continuous project grid inspires confidence only if fast and functional—**reject endless single-page load timeouts (`10s`) and dead menu buttons** by paginating/filtering Vault cleanly under `20` active cards. |
| **BUCK** (`buck.co/work`, `/work/spark-prove-better`, `/contact`) | Gold-standard B2B creative studio credibility | `11` disciplined discipline/industry filters + `2`-column / `4`-column density grid toggle on `/work`; structured `21`-role Credits table inside case studies | `4`-slide curated breakdown carousels inside `/work/spark-prove-better` keeping pages scannable instead of raw video dumps | Multi-hub global delivery (`5` live office clocks on `/contact` — *(avoid their `tel:undefined` London link)*) | **Adopt structured Role Credits (`Director`, `DOP`, `Editor`, `Color`, `Client`) inside every `/vault/[slug]` case study**, and add clean `2/3`-column or list toggle without bloat. |
| **Nexus Studios** (`nexusstudios.com/film/`, `/work/noche-ufc/`, `/contact/`) | Technical production authority for complex experiential & film briefs | **Purpose-routed `/contact/`** separating executive production (`eps@`), PR (`oc@`), and careers *(avoid mobile cookie banner overlapping filter bar)* | Deep production breakdown (`/work/noche-ufc/` cites exact `144M`-pixel engineering specs + director/client quotes) | Separates craft verticals cleanly (`18` filter tags) to let agency producers vet technical execution quickly | **Add concise Technical Specs & Deliverables badges** per Vault case (`Cinema Camera / Aspect / Cutdowns / Crew Days`) and separate **Production Estimate vs Campaign Enquiry** routes on `/contact`. |
| **Psyop** (`psyop.com/work/`, `/contact/`) | Distinct category + discipline taxonomy (`5` Categories + `13` Tags sidebar) | Dual-axis left sidebar filter (`Category` + `Tag`) allowing buyers to combine sector and medium | *(Observed SPA failure: blank canvas stalled on initial Nuxt shell load & flashed Cloudflare email guard)* | Dual-coast US production house targeting ad agencies & entertainment IP | **Never rely on client-side SPA canvas shells that blank initial HTML.** Use Psyop's clean `Medium × Industry` filter concept on server-rendered Next.js pages so Googlebot & mobile phones never hit empty boxes. |
| **Codesign** (`codesign.in/our-work`, `/about-us`, `/reach-us/`) | Sharpest Indian boutique brand consultancy clarity | Deliberately separates **Client Commissions** from **Self-initiated Projects**; `/about-us` defines `3` explicit engagement tiers | Dynamic accent palette shifts paired with clean editorial grids across case cards | High-selectivity design consultancy funneling inbound to `/reach-us/` without low-barrier form spam | **Separate real commercial commissions from self-initiated spec/test shoots** (`Showcase / Pilot` tag) instead of inflating client logos; articulate `2–3` clear engagement models on `/services`. |
| **NH1Design** (`nh1design.com/work`, `/project/tetr`, `/contact`) | Intellectual strategic framing tailored for enterprise Indian founders | Dual toggle **`By Industry` / `By Work`**; `/contact` includes Asana-backed brief upload + studio reel right beside intake | Distinctive serif + sans editorial pairing (`Merriweather` + `Work Sans` — *(note `/project/tetr` media timed out heavy scroll container)*) | Consultation-first B2B positioning using **Q&A problem-solution hooks** at case opening | **Copy the `By Industry` vs `By Delivery Type` (`Film` / `Photography` / `Campaign`) switcher** and open each Vault case with a `3`-line Brief/Challenge/Execution hook instead of generic hype. |
| **VGC** (`vgc.in/work`, `/work/tequiro`, `/about`, `/contact`) | Heavyweight Indian corporate & luxury hospitality credentials | `By Sectors` / `By Work` (`8` sectors), `/work/tequiro` (Ritz-Carlton Bangalore) proving luxury hospitality execution, clean `6`-field `/contact` form | Crisp architectural photography presentation with disciplined white-space & C-suite testimonial cards | Stacks third-party proof (`Designomics`, `ET Top 10`, C-suite quotes) next to hospitality/real-estate case studies | **Build verified C-suite/GM quotes inside `/vault/[slug]` and `/industries/hospitality` once written permission exists**, paired with a concise `6`-field structured intake form (`VGC` balance vs `IndieVisual` `16`-input overload). |
| **IndieVisual** (`indievisual.in/`, `/contact-us/`) | Strongest Indian B2B SaaS-assisted production transparency | Transparent entry pricing anchors (`₹35k` / `₹3L`), **`48`-hour estimate SLA promise**, dual tracks (`Xped` agile vs `dAIrector` bespoke) | Clean conversion tables (`2,000` videos / `200` brands / `50` cities — shown cleanly as operational scale); footer prints **GSTIN/CIN legal trust** | Removes opaque Indian agency friction for corporate procurement teams | **Print verified legal/business registration details & invoice readiness in Footer/Contact, guarantee a clear `24–48h` business-day estimate SLA**, and offer starting project brackets (`2–3` clear tiers) while staying bespoke rather than template-cheap. |
| **MN Photography** (`mnphotography.in/`, `/services/commercial-photography-udaipur`, `/contact-us`) | Closest **local Udaipur direct SEO competitor** | Local landing page (`/services/commercial-photography-udaipur`) packs `4` KPI badges, `4`-step timeline, & `8` buyer FAQs | *(Shortfall observed: home slider `/_next/image` `400` + `ChunkLoadError` black box, failed Fillout iframe embed leaving `0` contact inputs)* | Captures local Udaipur search intent cleanly through structured service/FAQ SEO blocks | **Out-execute MN Photography immediately on Udaipur commercial reliability:** own clean Udaipur commercial film + stone + hospitality FAQ SEO **without** third-party iframe form failures (`Fillout`) or broken `Next/Image` sliders. |
| **Jack Hardy** (`jackhardy.co.uk/hotel-photography`, `/about`, `/contact`) | Specialized international luxury hotel photographer authority | Bottom-docked `15`-link navigation bar + concise `5`-field contact form displaying registered **VAT/business number** | Deep atmospheric architectural/twilight hotel compositions *(though `500`-img page timed out load; mobile menu hit error; Alli AI broken script)* | Wins global hotel brand marketing teams via **Approved Brand Lists** + press credentials | **Display brand guidelines compliance & hospitality shoot etiquette** (`zero guest disruption`, `shot-list pre-approval`, `RAW/ProRes room consistency`) and GST registration on `/contact` — while capping gallery payloads strictly (`<=12–18` crisp stills per route). |
| **Will Pryce** (`willpryce.com/hotel-photography`, `/contact`) | Architectural gravitas & calm editorial authority | `5` regional hotel sub-galleries + architectural essays on stone, light & space | Measured architectural verticals, daylight fidelity, unhurried gallery pacing | **Geographic representation partnership** (London studio + Dubai `Magnet Connect` rep) instead of faking local UAE branches | **Adopt architectural light-honesty across Stone & Hospitality photography**, and model international readiness **honestly** (Udaipur studio + producer travel/regional coordination) instead of faking Dubai/US `LocalBusiness` offices. |
| **Paul Reiffer** (`paulreiffer.com/commercial/hotels-hospitality/`) | Best commercial hospitality **conversion segmentation** in benchmark set | Breaks hospitality explicitly into **`Rooms & Suites`**, **`F&B`**, **`People`**, and **`Architecture`** sub-portfolios + inline **`Request Portfolio`** trigger | High-dynamic-range twilight architectural exteriors paired with **W Hotels** & **Minor Hotels** quotes + BIPP/RPS badges | Speaks directly to hotel **production anxiety** via 3 pillars: `Brand-safe`, `Production-ready`, `Built to last` | **Directly mirror `Rooms & Suites / F&B / Grounds & Architecture` categorization inside `/industries/hospitality`** and speak to GM/marketing director production-safety concerns rather than abstract `"selling feelings"`. |
| **Blue Horse Pictures** (`bluehorsepictures.com/photography/product-ecom`, `/contact`) | Pragmatic Indian commercial studio clarity for E-com/Product buyers | Explicitly distinguishes **Clean White/Grey Catalogue E-com Stills** vs **Lifestyle Styled Shoots**; persistent `Enquire Now` + `6`-field form | Studio founder-led face (`Akash Singhal`) paired with clear packshot vs styled tabletop samples *(note minor Home 2013 vs About 2016 date slip to avoid)* | Captures high-volume Indian D2C/exporter catalogue enquiries by honoring plain white/neutral packshots alongside creative lifestyle work | **Directly fix 3dotcreatives' biggest Stone/Product mistake:** stop disparaging neutral showroom/catalogue photography! Offer **Calibrated Catalogue + Architectural Application** side by side for Marble, Fashion, and Jewellery. |
| **Shoot 'n' Freeze** (`shootnfreeze.com/en/photography/infra`, `/en/contact`) | Industrial/infrastructure heritage (`Since 1978`) serving B2B manufacturing/real estate | `/en/contact` features **`Email` vs `WhatsApp` radio preference toggle** + cascading `Service -> Specialisation` dropdowns | High-density `4`-col desktop / `2`-col mobile masonry gallery showcasing scale industrial shoots *(avoid their splash-screen delay & blank contact map widget)* | Built for industrial/infra marketing heads needing predictable category matching | **Use Shoot 'n' Freeze's cascading `Industry × Deliverable Needed` form selector and `Preferred Reply Channel` toggle (`Email` vs `Phone/WhatsApp`)** without slow splash loaders. |
| **Edmund Sumner** (`edmundsumner.co.uk/houses`, `/houses/belvali-house-india`) | Benchmark architectural elegance & India architectural relevance | Zero-clutter Swiss grid list on mobile; lightbox case opening with disciplined `Project / Location / Architect` metadata tuple | Calibrated daylight interior geometry *(including `Belvali House India` lighting balance)* | Zero packaged pricing/forms — relies purely on `25+` yrs architectural monograph reputation *(unsuitable as-is for growth studio, vital for visual restraint)* | **Adopt `Project / Location / Architect-or-Client` clean metadata headers on Real Estate & Stone case studies** and calibrate natural daylight color accuracy over heavy teal-orange cinematic grading. |

---

## Section D. Recommended Website Strategy & Commercial Operating Model

### 1. Brand Positioning Statement
> **3dotcreatives** is a Udaipur-based commercial film, photography, and selective brand campaign studio. We partner with luxury hotels, marble and architectural material brands, consumer labels, educational institutions, and creative agencies to plan and produce visually disciplined campaigns—built from approved briefs through calibrated post-production for digital, print, architectural specifiers, and paid media.

### 2. Recommended Homepage Hero Copy (Polished English)

- **Eyebrow (`12px` uppercase, `0.14em` tracking):** `UDAIPUR · PAN-INDIA & INTERNATIONAL COMMISSIONS`
- **Primary `<h1>` Headline:**  
  `Commercial film and photography built for hospitality, architectural stone, and growing brands.` *(12 words — immediate clarity across buyers and Googlebot; pairs well with crisp alternate: `Visual production for luxury stays, stone exporters, and ambitious brands.`)*
- **Supporting Subheadline (`24–32` words):**  
  `From multi-property hotel shoots and calibrated marble catalogues to high-trust institutional films—planned with clear shot lists, delivered with usage rights, and selectively paired with direct-booking campaigns.`
- **Credibility Line (strictly verified facts only):**  
  `Hospitality · Architectural Stone · Fashion & Product · Education · Agency Crew Partner — Based in Udaipur / Nathdwara, Rajasthan`
- **Primary CTA:** `Request a Production Estimate` -> `/contact?intent=production`
- **Secondary CTA:** `Explore Selected Work` -> `/vault`

### 3. Value Proposition & Four Differentiation Pillars
1. **Sector-Specific Visual Discipline (Not One-Size Filters):** Hotel suites retain inviting natural warmth; marble slabs preserve true vein & finish undertones without heavy cinematic color-wash; garments retain true fabric shade.
2. **Production Planning Built for Busy Ops Teams:** Clear pre-shoot shot lists, floor/property etiquette (minimum guest/campus disruption), named crew accountability, and scheduled approval milestones.
3. **Production-First, Campaigns Separated:** Core revenue comes from production excellence; paid ad campaigns are offered selectively to properties with strict separation between studio fees, production costs, and pass-through ad spend.
4. **India Roots, Regional Cost Efficiency, Export-Ready Standards:** Operating out of Udaipur/Nathdwara gives clients direct access to Rajasthan's luxury heritage and stone belt plus experienced travel-ready crews for Pan-India, UAE, and global commissions.

### 4. ICPs, Exclusions & Qualification Framework

- **Primary ICPs:** (1) Luxury & heritage hotel/resort marketing teams (`Production-only`); (2) Resorts/boutique hotels committing separate production + media budgets (`#hotel-campaigns`); (3) Marble/stone exporters & architectural material brands requiring both quarry/factory film and calibrated B2B slab catalogues; (4) Creative/digital agencies seeking a trusted Rajasthan production execution unit.
- **Secondary ICPs:** Fashion/ethnic apparel catalogues (`DivyaMatrika`/`Charvi` tier), Educational campuses (`SSS Campus` tier), F&B/culinary launches, Event brand activations (`24–48h` turnaround), Real Estate & Jewellery (gated as `Pilot / Selective` until flagship case shoots publish).
- **Poor-Fit / Referral Policy:** Solo homestays or early startups requesting `"all-inclusive monthly social + ads + photography + website"` under entry production budgets are routed away from open retainers to a transparent **1-to-2-Day Starter Visual Sprint** (`/services#visual-sprint`) or declined politely via auto-guidance in `/contact`.

### 5. Conversion Strategy & Sales Stage Definitions

| Funnel Level | User Actions & Assets | Exact Trigger / Condition |
|---|---|---|
| **Primary Conversions** | 1. **Production Brief Submission** (`/contact?intent=production` -> `POST /api/enquiries`)<br>2. **Hospitality Campaign Assessment** (`/contact?intent=campaign` -> `POST /api/enquiries`)<br>3. **Agency Production Estimate Request** (`/services#agency-production` -> `/contact?intent=agency`) | Server persists valid form record (`201 Created` + durable `3DC-YYYYMMDD-XXXX` reference ID) and dispatches staff notification. |
| **Secondary Micro-Conversions** | Case study full views (`>50%` scroll), sector spec sheet / Production Scope PDF checklist download *(if offered)*, verified WhatsApp drawer interaction | Intent signal only. **WhatsApp clicks NEVER count as qualified studio enquiries unless verified in staff log with client name, company, scope & budget fit.** |

#### Studio CRM / Sales Pipeline Stage Definitions (Internal Governance)
- **Raw Submission (`submitted`):** Any stored brief passing server validation and spam check.
- **Qualified (`qualified`):** Marked by Founder/Coordinator ONLY after verifying: (1) real buyer identity & business domain/property/factory, (2) deliverable scope aligns with Lead/Supporting/Selective capacity, (3) timeline fits crew availability, AND (4) buyer confirms minimum viable fee floor **without** demanding pass-through media confusion or guaranteed unverified ROI.
- **Proposal (`proposal_sent`):** Written treatment/scope memo + itemized production estimate (day rates, gear, post, revision cap, licensing terms; or separate management fee + spend schedule) delivered with confirmation timestamp.
- **Won (`won`):** Signed commercial scope/SOW + cleared advance deposit invoice in studio bank/books. *(Never mark verbal WhatsApp interest as Proposal or Won.)*

---

## Section E. Final Website Sitemap & Navigation

### 1. Header & Footer Architecture

- **Top Navigation Bar (`<= 5` core text links + Search trigger + `1` primary CTA button):**
  - **Logo:** `3dotcreatives` (`Link` to `/`)
  - **Primary Nav:** `Work` (`/vault`) | `Industries` (`/industries` + clean accessible dropdown covering active sectors) | `Services` (`/services`) | `Studio` (`/studio`) | `Search` icon button (`opens existing SearchOverlay` — never `⌘K`-only!)
  - **Primary Action Button:** `Start a Brief` (`/contact`)
  - *Rule:* Fixed contrast handling via explicit page contrast token (`theme="dark"` on `/contact`, `/studio`, `/industries/stone` dark bands; `theme="light"` on editorial light pages), mobile hamburger opens full `inert`-aware focus-trapped sheet with crisp close `×` SVG button and visible `Industries` accordion.

- **Footer (`4` Clean Responsive Columns):**
  1. **Brand & Office Base:** Studio summary, `Udaipur · Nathdwara, Rajasthan, India` (Pan-India & international commissions), verified GST/registration status badge *(once confirmed by founder)*, studio email (`hello@3dotcreatives.in` or unified `team@`), studio phone (`+91 72969 02012`).
  2. **Navigation & Industries:** `Work (/vault)`, `Hospitality`, `Stone & Marble`, `Fashion & Product`, `Education & Events`, `All Industries (/industries)`.
  3. **Services & Studio:** `Brand Film & Photography`, `Hotel Growth Campaigns`, `Agency Crew Partner`, `About the Studio`, `Contact & Estimate`.
  4. **Legal & Connect:** `Privacy Policy`, `Terms of Service`, `Instagram`, `LinkedIn`, `YouTube/Vimeo` *(verify active profiles only — drop dead links)*.

### 2. Phased Route Map (MVP Launch vs. Deferred)

| Phase | Routes Included | Purpose & Status |
|---|---|---|
| **Launch MVP (Phase 1)** | `/` (Refactored Hero + Selected Work + Buyer Paths + Process)<br>`/vault` & `/vault/[slug]` (`19` deduplicated, `dtymagpoi`-repaired cases + permission statuses)<br>`/industries` (Unified directory) + `/industries/{hospitality,stone,fashion,food,education,events,sports}`<br>`/industries/{realestate,jewellery}` (Honest commissioning brief & technical standards pages marked `"Request Pilot / Sample Shoot"` until full cases ship)<br>`/services` (With anchors `#brand-films`, `#commercial-photography`, `#hotel-campaigns`, `#agency-production`, `#visual-sprint`)<br>`/studio` (Crew, gear workflow, honest base & travel territory)<br>`/contact` (Unified dynamic intake supporting `?intent=...&sector=...`)<br>`/legal/privacy-policy`, `/legal/terms` | Clean, coherent, credible funnel with zero `401` media, zero placeholder text, and zero broken mobile views. |
| **Deferred / Post-Launch Gate (Phase 2+)** | `/journal` *(production notes/articles)*<br>`/lab` *(interactive tools/color references)*<br>`/locations/uae` or `/locations/usa` *(regional landing pages)* | **Keep unlinked / `301` redirected at launch.** Publish ONLY after: (a) `>= 3` technical articles exist for Journal, AND (b) `>= 2` verified UAE or US client projects with shoot location proof exist for Locations. |

### 3. Consolidation & Redirect Matrix

| Old / Duplicate / Satellite URL | Action | Destination | Rationale |
|---|---|---|---|
| `https://3dotcreatives.in/*` (apex) | **Keep Vercel `308`/`301` Permanent** (currently `307`) | `https://www.3dotcreatives.in/*` | Fix canonical host permanently and sync `robots.txt` + `sitemap.xml` + JSON-LD to `https://www.3dotcreatives.in`. |
| Duplicate Vault entries (`/vault/shake-plus` vs `shakeplus-sports`) | **`301` Redirect** duplicate slug -> primary slug; strip `3` exact duplicate objects from `projects.ts` | `/vault/shakeplus-sports` | Ends asset cannibalization and cleans `sitemap.xml` from `41` entries down to `38` unique URLs. |
| `/journal`, `/lab` *(until authored)* | **`301` Redirect** *(or `noindex` if strictly holding internal draft)* | `/studio` (`/journal`), `/services` (`/lab`) | Eliminates `"Coming Soon"` thin `200` pages from Google index. |
| `/locations/dubai`, `/locations/usa` *(local uncommitted)* | **Delete from working tree** prior to deploy | N/A (`404` or redirect to `/contact`) | Removes `-9999px` spam copy, `"22+ Brands across GCC"` copy-paste bug, unverified pricing, and false `LocalBusiness` markup. |
| `hospitalityportfolio.vercel.app`, `clothingportfolio.vercel.app`, `eventportfolio.vercel.app`, `restaurentportfolio.vercel.app`, `educationalportfolio-ten.vercel.app` | **Salvage working media -> `301` (if hosted on controlled Vercel project) -> Decommission** *(Note: check `vercel.json` redirects on those Vercel projects to point root traffic -> matching `www.3dotcreatives.in/industries/{sector}`)* | `/industries/hospitality`, `/industries/fashion`, `/industries/events`, `/industries/food`, `/industries/education` | Retires `EVNTR.LIVE` fake team, `3dotcreatives.com` wrong canonical, `919876543210` dummy numbers, and unverified ROI calculators cleanly. |

---

## Section F. Complete Design System & Mobile-First Architecture

### 1. Color & Contrast Tokens (`app/globals.css`)
Keep the studio's warm cream editorial canvas and deep obsidian film backdrop, while eliminating current sub-threshold contrast combinations (`rgba(255,255,255,0.3)` / `#9E9C96` low-opacity text and `Navbar` dark-on-dark bug on `/contact`).

| Token | Hex / Value | Usage | Verified WCAG AA Ratio |
|---|---|---|---|
| `--surface-light` | `#F6F4EF` | Editorial canvas (Vault, Services, Industries Index, Legal) | Background |
| `--surface-light-elevated` | `#FFFFFF` | Cards, form inputs on light pages, filter surfaces | Background |
| `--surface-dark` | `#0B0B0C` | Cinema canvas (`/`, `/studio` reel, `/contact`, `/industries/stone`) | Background |
| `--surface-dark-elevated` | `#161618` | Dark form controls, specs cards, drawer backdrops | Background |
| `--ink-primary-light` | `#121212` | Primary headings & body copy on `--surface-light` | **`17.1:1`** on `#F6F4EF` |
| `--ink-secondary-light` | `#4E4D48` | Captions, metadata, secondary descriptions on `--surface-light` | **`7.6:1`** on `#F6F4EF` |
| `--ink-primary-dark` | `#F5F2EB` | Primary headings & body copy on `--surface-dark` | **`17.5:1`** on `#0B0B0C` |
| `--ink-secondary-dark` | `#B8B4AA` | **Replaces `rgba(255,255,255,0.3)`** form labels, eyebrows, metadata on `--surface-dark` | **`8.9:1`** on `#0B0B0C` |
| `--accent-warm` | `#C86D44` | Editorial terracotta CTA accent / active filter highlight *(pair with dark `#121212` or large bold fill)* | Contextual UI accent |
| `--border-light` | `rgba(18, 18, 18, 0.14)` | Hairlines, grid dividers, input outlines on light surfaces | Structural |
| `--border-dark` | `rgba(245, 242, 235, 0.20)` | **Replaces faint borders** around Contact inputs & dark cards | Structural |
| `--status-error-dark` | `#FF7A70` | Form validation alerts on `--surface-dark` | **`6.9:1`** on `#0B0B0C` |
| `--status-success-dark` | `#6FE3A1` | Submission confirmation reference banner on `--surface-dark` | **`11.8:1`** on `#0B0B0C` |

### 2. Typography Scale & Editorial Discipline
Preserve existing preloaded Google fonts from `app/layout.tsx` (`DM_Serif_Display` for `--font-display`, `DM_Sans` for `--font-sans`)—zero additional font downloads.

| Role | Font Family | Desktop / Responsive `clamp()` | Line Height | Tracking | Rules |
|---|---|---|---|---|---|
| **Display Hero (`H1`)** | `DM Sans` / `DM Serif Display` italic accents | `clamp(2.25rem, 4.4vw, 4.25rem)` | `1.04` | `-0.025em` | Every route MUST have exactly **1 visible `<h1>`** in SSR HTML (`0` missing `h1` like `/industries/stone`). |
| **Section Heading (`H2`)** | `DM Sans` (`500`) | `clamp(1.625rem, 2.6vw, 2.5rem)` | `1.14` | `-0.02em` | Clear visual jump from card subheads. |
| **Card / Sub-Heading (`H3`)** | `DM Sans` (`500`) | `clamp(1.125rem, 1.4vw, 1.375rem)` | `1.28` | `-0.01em` | Visible statically on cards—never `opacity: 0` awaiting hover. |
| **Editorial Body** | `DM Sans` (`400`) | `clamp(1rem, 1.05vw, 1.0625rem)` (`16–17px`) | `1.62` | `0em` | Constrain prose columns to `max-width: 65ch`. |
| **Form Labels & Metadata** | `DM Sans` (`500`) | `0.8125rem` (`13px`) | `1.4` | `0.04em` | **Upgraded from `10px`**. `<input>` & `<select>` font-size fixed at **`16px` (`1rem`) minimum** to prevent mobile iOS auto-zoom. |
| **Eyebrow / Filter Tag** | `DM Sans` (`600`) | `0.75rem` (`12px`) uppercase | `1.2` | `0.10em` | Minimum `44px` tap target height for interactive chips (`py-2.5 px-4`). |

### 3. Grid, Spacing, Components & Interaction States
- **Grid Container:** `max-width: 1320px`, horizontal padding `clamp(16px, 4vw, 48px)`.
  - Desktop (`>=1024px`): `12` columns, `24px` gutter.
  - Tablet (`640–1023px`): `8` columns, `20px` gutter.
  - Mobile (`<640px`): `4` columns (or `1`-col stacked blocks), `16px` gutter.
  - **Overflow Hardening:** Every grid item and flex child includes `min-width: 0`; top-level wrappers enforce `overflow-x: clip` (never `overflow-x: hidden` where sticky sub-navs exist). Fixes the **`142px` horizontal overflow** verified across mobile routes today.
- **Spacing Scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`. Section vertical rhythm: `clamp(56px, 8vw, 112px)`.
- **Component Tokens:**
  - **Primary Button (`Start a Brief` / `Request Estimate`):** Height `>= 48px`, padding `0 24px`, sharp editorial radius `4px`, high-contrast invert fill (`#F5F2EB` bg / `#0B0B0C` ink on dark; `#121212` bg / `#F6F4EF` ink on light), `2px solid` focus ring offset `2px`.
  - **Portfolio Card (`VaultCard`):** Aspect ratio `16:10` (landscape showcase) or `4:5` (fashion portrait grid), rounded `4px` media frame with clean `12px` text block **permanently below thumbnail** (`Project Title`, `Client — City` or `Pilot`, `Industry · Deliverable Type`, arrow `View Case →`). No hover-only titles.
  - **Interactive Filter Bar:** Clean wrapped flex-wrap row (`flex-wrap: wrap; gap: 8px`) or horizontal scroll snap strip **contained inside viewport padding** so `"Stone"` never clips beyond `390px`.
- **Motion & Cursor Accessibility:**
  - **Remove global `cursor: none !important`** from `app/globals.css` and retire `<CustomCursor />` over interactive inputs/links so OS pointers, screen magnifiers, and trackpads work natively.
  - Honor `@media (prefers-reduced-motion: reduce)`: disable video autoplay & Lenis smooth-scroll interpolation; render instant clean poster frames and standard native scroll.

### 4. Dedicated Mobile Experience Plan (`390×844` Mandatory Sign-Off Fixes)
Directly closes every mobile failure verified in browser testing (`bd31cc4c`):
1. **Eliminate `142px` Overflow:** Audit oversized transform/marquee wrappers, filter bars (`flex-wrap: wrap`), `.vault-art` class names (add matching Tailwind responsive grid classes directly in JSX `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` instead of unlinked CSS selectors), and long unbroken uppercase strings (`overflow-wrap: anywhere`).
2. **Restore Service Row CTAs on Mobile:** Delete `.services-cap-cta { display: none !important; }` from `globals.css`. Render a crisp full-width `"Request Production Estimate →"` / `"Check Campaign Fit →"` link cleanly underneath every Service description on `<768px`.
3. **Fix Footer Responsive Collapse:** Replace missing `.footer-nav-cols` JSX hook with semantic Tailwind/CSS Grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`.
4. **Form-First Mobile `/contact`:** Reverse CSS `order` on mobile (`<1024px`) so `<ContactForm />` sits immediately below the compact heading (`y ~ 180px`, above the fold), and move email/phone/WhatsApp fallback card **below** the submit button.
5. **Accessible Mobile Drawer & Contrast:** Pass `theme="dark" | "light"` explicitly from page/layout wrapper so `/contact` header links stay legible (`#F5F2EB` on `#0B0B0C`); bind `aria-expanded`, `inert` when closed, focus trap when open, `Escape` close key, and crisp `×` SVG close icon (replacing blank cream circle).

---

## Section G. Page-by-Page Implementation Specifications

### 1. Homepage (`/`) — Exact Section-by-Section Spec (Replaces `StoryCanvas`)

*(Each section includes Objective, Headline, Subheadline, Body Copy, CTA, Trust Proof, Visual Assets, Layout Structure, Responsive Behavior, and Developer Notes.)*

#### Section 1A — Header Navigation Bar
- **Objective:** Instant studio credibility, industry discovery, search trigger, and brief routing with zero contrast failures.
- **Headline / Subheadline / Body:** N/A (Navigation chrome). Brand wordmark: `3dotcreatives`.
- **CTA:** Primary nav pill `Start a Brief` (`/contact`). Links: `Work` (`/vault`), `Industries` (`/industries` dropdown), `Services` (`/services`), `Studio` (`/studio`), Search button (`Search` icon -> `SearchOverlay`).
- **Trust Proof:** Clean visual hierarchy; consistent brand spelling.
- **Visual Assets:** Crisp SVG logo mark (`<= 2KB`), `lucide-react` Search & Menu/Close icons (already installed in `package.json`).
- **Layout Structure:** Fixed single row `height: 68px`, `justify-between`, Backdrop blur once scrolled past hero.
- **Responsive Behavior:** Desktop `>=1024px` horizontal links; Mobile `<1024px` collapses links into focus-trapped drawer while keeping `3dotcreatives` logo, Search icon, and `Menu` button inside `390px` viewport cleanly.
- **Developer Notes:** Refactor `components/navigation/Navbar.tsx`. Pass `navVariant="dark" | "light"` via route config so `/contact` & dark heroes receive crisp light links (`#F5F2EB`) before scroll. Keep `hidden` + `inert` when mobile menu closed.

#### Section 1B — Above-the-Fold Hero (`HeroEditorial`)
- **Objective:** Tell an executive buyer within `3` seconds what 3dotcreatives produces, who it serves, and how to see proof or start a brief.
- **Headline (`<h1>`):** `Commercial film and photography built for hospitality, architectural stone, and growing brands.`
- **Subheadline:** `Planned on real shot lists, produced across India and international locations, and delivered ready for digital, print, specifier catalogues, and performance campaigns.`
- **Body Copy / Micro-Proof:** `Hospitality · Stone & Architecture · Fashion · Education · Agency Production Partner`
- **CTA:** Primary: `Request a Production Estimate` (`/contact?intent=production`) · Secondary: `Explore Selected Work` (`/vault`).
- **Trust Proof:** Real working hero visual still / loop from verified production (`Chomu Palace` or restored `Chandravilla` + fallback verified still) with optional click-to-open `45s` Showreel modal.
- **Visual Assets:** Desktop: static `<Image priority>` LCP poster paired with lazy `<= 3.5MB` muted ambient `<video preload="metadata">` (autoplays ONLY when `(prefers-reduced-motion: no-preference)` and viewport `>= 1024px`). Mobile `<1024px`: crisp `<Image priority>` still (`<= 180KB` AVIF/WebP) + `Play Reel` button (`0` immediate MP4 stall).
- **Layout Structure:** `12`-col asymmetric split on dark `#0B0B0C` stage (`7` cols crisp editorial typography + dual CTA left/top-aligned; `5` or full-bleed `16:10` framed reel stage right with protected readability gradient — zero overlay text over focal faces/architecture). Height capped at `min(88vh, 820px)` so next section peeks cleanly above desktop bottom edge.
- **Responsive Behavior:** Stacks cleanly on mobile (`390px`): H1, 2-line subhead, both CTAs visible above fold, crisp `16:9` poster card directly below (`0px` overflow).
- **Developer Notes:** Completely remove `StoryCanvas.tsx` from `app/page.tsx`. Use SSR/RSC so Googlebot sees full `<h1>` + links immediately in raw HTML (`live_probe` fixed from `h1s: []` -> `1` valid `H1`).

#### Section 1C — Buyer Decision Router (`Who We Produce For`)
- **Objective:** Immediately self-select different buyers (Luxury Hotel vs. Hotel Campaigns vs. Marble Exporters vs. Agencies) without diluting positioning.
- **Headline (`<h2>`):** `Choose the production path built for your brief.`
- **Subheadline:** `Every project is scoped to the commercial decision your visuals must support.`
- **Body Copy (4 Scannable Buyer Cards):**
  1. **Luxury Hotels & Heritage Resorts (Production-Only):** `Multi-space brand films, rooms & suites stills, F&B and architectural galleries delivered with hotel-safe scheduling and full commercial licensing.` -> CTA: `Explore Hospitality Work` (`/industries/hospitality`)
  2. **Resorts Seeking Direct-Booking Campaigns:** `Quarterly visual production paired with transparent paid media—production fee, management fee, and ad spend separated cleanly.` -> CTA: `View Campaign Scope` (`/services#hotel-campaigns`)
  3. **Marble Exporters & Stone Brands:** `True-to-colour slab & finish catalogues alongside quarry and factory process films engineered for global architects and buyers.` -> CTA: `Explore Stone & Marble` (`/industries/stone`)
  4. **Agencies & Outstation Marketing Teams:** `Trusted Rajasthan and Pan-India on-set production crew, structured call sheets, clean graded masters, and confidential white-label delivery.` -> CTA: `Request Agency Estimate` (`/services#agency-production`)
- **Trust Proof:** Role clarity directly mirrors enterprise buying behavior.
- **Visual Assets:** Clean typographic cards with subtle `16:9` verified sector thumbnail strip above each card (optional icons removed cleanly to keep high craft).
- **Layout Structure:** `4`-column horizontal grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, `1px` crisp borders on `--surface-light`).
- **Responsive Behavior:** `4 -> 2 -> 1` column clean stacking.
- **Developer Notes:** Pure Server Component cards linking directly via Next.js `<Link>`.

#### Section 1D — Curated Selected Work (`FeaturedWork`, 6 Verified Productions)
- **Objective:** Prove craft range across top industries with clickable case studies (`0` dead `<div>` cards, `0` `401` URLs).
- **Headline (`<h2>`):** `Selected productions.`
- **Subheadline:** `Curated client work across hospitality, industrial stone, fashion, and institutional film.`
- **Body Copy:** Each card renders permanent visible title, verified sector badge, client/location subtitle, and short `1`-line production scope (`e.g. "Factory Process Film · Kishangarh"`, `"Campus Documentary · Rajasthan"`). Notice: distinguish client commissions cleanly from any pilot/internal test work.
- **CTA:** `View All Projects` (`/vault`), plus individual card link (`/vault/[slug]`).
- **Trust Proof:** Only projects with **HTTP `200/206` verified media** and confirmed naming publish here (`Chandravilla` / `Chomu` once `dtymagpoi` restored via `mrq87h9eg`/`dkgzikfwu`, `RK Marble`, `Prem Marble`, `DivyaMatrika`, `SSS Campus`, `Sakhdi` via `dm2cselvt`).
- **Visual Assets:** `16:10` WebP/AVIF poster images (`<= 220KB` each) with optional hover motion preview on desktop (`HoverVideo` refactored cleanly with `<video aria-hidden="true">` and keyboard focus ring on parent `<Link>`).
- **Layout Structure:** `12`-col grid (`2` large `6`-col featured cards top row + `4` cards or `2×3` balanced grid).
- **Responsive Behavior:** `3 -> 2 -> 1` col stack; card titles stay permanently visible beneath poster (`0` hover gating).
- **Developer Notes:** Refactor `components/sections/FeaturedWork.tsx`. Remove hardcoded `"23 productions · 8 industries"` string; pull real published count dynamically from cleaned dataset (`filter(p => p.status === 'published')`).

#### Section 1E — Multi-Industry Coverage Strip (`IndustriesIndexPreview`)
- **Objective:** Keep multi-industry breadth clear without making the studio look unfocused; eliminate hidden static routes.
- **Headline (`<h2>`):** `Industries we serve.`
- **Subheadline:** `Dedicated visual workflows tailored to each sector's buyers.`
- **Body Copy:** Clean editorial row listing proven industries (`Hospitality & Resorts`, `Marble & Natural Stone`, `Fashion & Apparel`, `Education`, `Food & Culinary`, `Events & Sports`) + clearly flagged **`Pilot / Selective Commissions`** (`Real Estate`, `Jewellery`).
- **CTA:** Row click -> `/industries/[slug]`; bottom link -> `Compare All Industries` (`/industries`).
- **Trust Proof:** Direct sample counts shown accurately (`e.g. "5 Hospitality Productions"`, `"2 Stone Films"` — zero `"Building portfolio"` mismatch against live Vault).
- **Visual Assets:** Interactive single-frame desktop preview thumbnail updating calmly on row focus/hover *(never flashing or shifting layout)*; clean accordion/pill list on mobile.
- **Layout Structure:** Full-width structured table/accordion list on `--surface-light`.
- **Responsive Behavior:** Collapses image preview on mobile to fast single-column directory links with deliverable tags.
- **Developer Notes:** Refactor `components/sections/IndustriesGrid.tsx` to read from unified `lib/data/industries.ts` source shared by `/industries` and `Navbar`.

#### Section 1F — Capabilities & Commercial Scope (`How We Work & Core Offers`)
- **Objective:** Present Primary Lead Offers separately from Selective Add-Ons & Proof-Gated scopes.
- **Headline (`<h2>`):** `Capabilities structured around deliverables.`
- **Subheadline:** `Lead with production. Add paid acquisition only when unit economics fit.`
- **Body Copy:** Three distinct columns/tabs: *(1) Lead Production (Film, Stills, Direction & Post)*, *(2) Selective Hotel Growth Campaigns (Media & Production Split)*, *(3) Agency Execution & Visual Sprints*. Plus brief 4-step studio process strip (`01 Scope & Rights -> 02 Pre-Production -> 03 On-Site Capture -> 04 Calibrated Post & Handoff`).
- **CTA:** `Review Full Scope & Deliverables` (`/services`).
- **Trust Proof:** Explicit transparency on `2` revision rounds, asset format delivery, and separate media-spend pass-through.
- **Visual Assets:** Clean editorial typography & step numbers (`01`–`04`). Zero cheesy clip-art icons.
- **Layout Structure:** `3`-column Service Tier block + `4`-step horizontal Process strip on alternating dark `#0B0B0C` section.
- **Responsive Behavior:** `3 -> 1` cards; `4 -> 2 -> 1` process steps.
- **Developer Notes:** Consolidate `ProcessSection.tsx` & `Services` overview copy into clean RSC section.

#### Section 1G — Studio Credibility & Crew Strip (`StudioStatement`)
- **Objective:** Establish real human ownership in Udaipur/Nathdwara while replacing vague `"100+"` hype.
- **Headline (`<h2>`):** `Built by directors, cinematographers, and editors—not account layers.`
- **Subheadline:** `Led by Karanveer Singh Khinchi alongside an in-house core crew operating from Udaipur / Nathdwara across India and international briefs.`
- **Body Copy:** Concise narrative + real `5`-member crew roles (`Karanveer Singh Khinchi — Founder & Creative Director`, `Pradhuman Singh — Cinematography / DOP`, `Preet Suthar — Direction / Visual Execution`, `Hiyan Chauhan — Production & Post`, `Dev — Editing / Post-Production`) + verified delivery geography disclosure.
- **CTA:** `Meet the Studio & Crew` (`/studio`).
- **Trust Proof:** Real team photography *(fixing `401` on `/studio` first)*; zero fictional personas (`EVNTR.LIVE` names strictly banned); zero unverified brand logos (`Fairmont`, `Lords`, `KALJO`, etc. shown ONLY if founder confirms written proof).
- **Visual Assets:** `1` crisp editorial studio/BTS landscape image (`<= 250KB`).
- **Layout Structure:** `6/6` horizontal grid (`Image` left + `Crew & Logistics` copy right) on `--surface-light`.
- **Responsive Behavior:** Image `16:10` top, concise bio + CTA below.
- **Developer Notes:** Merge clean elements from `StudioStatement.tsx`; delete fake `LogoStrip.tsx` placeholders until client permissions exist.

#### Section 1H — Closing Brief Conversion Section (`ContactAnchor`)
- **Objective:** Convert ready buyers into specific project briefs before footer exit.
- **Headline (`<h2>`):** `Planning a shoot, property launch, or stone catalogue?`
- **Subheadline:** `Share your sector, location, and timeline. Receive a written scope and production estimate within 24–48 business hours.`
- **Body Copy:** Clarifies required brief inputs (`Project type`, `Deliverables`, `Shoot dates`, `Location`) + optional secondary WhatsApp quick-question link.
- **CTA:** Primary: `Start a Project Brief` (`/contact`) · Secondary: `Quick WhatsApp Question` (`https://wa.me/917296902012` with `utm_source=home_anchor`).
- **Trust Proof:** Explicit `24–48` business-hour estimate commitment (`IndieVisual / VGC` clarity).
- **Visual Assets:** High-contrast dark `#0B0B0C` band with bold hairline border.
- **Layout Structure:** Centered or `8/4` wide editorial closing band directly above Footer.
- **Responsive Behavior:** Single stack (`56px` vertical padding), full-width buttons `<640px`.

---

### 2. Core Route Specifications (`/vault` through `/legal/*`)

| Route | Structural & UX Changes Required | Buyer Conversion & Proof Rules |
|---|---|---|
| **`/vault` (`VaultClient.tsx`)** | Dual filter controls (`Industry` dropdown/pills + `Format`: All / Film / Photography / Catalogue) wrapping cleanly inside `390px` viewport (`0px` overflow); replace hover-only overlay titles with permanent crisp metadata below card thumbnail (`Project`, `Client / Location`, `Deliverable Type`, badge `[Commission]` vs `[Pilot]`); clean `3/2/1` responsive grid (`vault-art` class fix). | Deduplicate `PROJECTS` cleanly (`24` -> `19` unique shoots); restore/migrate all `12` `401` `dtymagpoi` cards before release. Remove unverified `"VIEW →"` dead hover opacity. |
| **`/vault/[slug]`** | Keep `1` crisp hero showcase player (video OR high-res frame) + sequential storyboard/gallery below — **remove duplicate simultaneous second `<video autoPlay>` inside `CaseStudyMedia`**; replace collapsed `"Project Metadata (AI Search)"` `<details>` with visible **`Project Specifications`** table (`Client`, `Location`, `Scope`, `Format`, `Credits`, `Usage Rights`, `Outcome / Status`); add buyer-matched end CTA (`e.g. Hotel Film Estimate` vs `Stone Catalogue Pilot`). | Sanitize all `result` & `geoQA.outcome` copy so only verified deliverables or client-approved quotes publish; visibly label missing outcomes `[Outcome withheld / NDA]` or `[Deliverable verified — performance tracking managed internally by client]`. |
| **`/industries`** | Promote to main `Navbar`. Show all core active verticals uniformly (`Hospitality`, `Marble & Natural Stone`, `Fashion`, `Education`, `Food & Beverage`, `Events`, `Sports`) plus clearly badged `Pilot Commissions` (`Real Estate`, `Jewellery`). Fix `Shri Radhe Boutique` typo (Fashion, not Hospitality) and show real counts matching `Vault`. | Include explicit commissioning note per sector card (`Production-Only` vs `Content + Campaigns` vs `Pilot Shoot`) plus direct link to sector page. |
| **`/industries/hospitality`** | Segment verified gallery tabs directly after **Paul Reiffer**: `Rooms & Suites`, `F&B & Dining`, `Property & Architecture`, `Guest Experience Films` *(using verified `mrq87h9eg` + `dkgzikfwu` assets after client sign-off)*. Add explicit `Two Hospitality Tracks` callout separating **(A) Brand Production-Only** vs **(B) Content + Paid Booking Campaigns**. Remove unverified FAQ ROI statistics. | Link Track A -> `/contact?sector=hospitality&intent=production`; Link Track B -> `/services#hotel-campaigns`. Add explicit **Zero Guest Disruption Protocol** box. |
| **`/industries/stone`** | **Immediate fixes:** Add explicit semantic **`<h1>`** (`Marble, granite, and architectural stone films—paired with colour-calibrated slab catalogues.`); remove `500vh` `StoneJourney` scroll pin and `SCROLL` overlay collision; **rewrite hostile copy** (`"We don't walk into a showroom..."`) to welcome **both** quarry/factory brand films (`RK Marble`, `Prem Marble`) AND **true-to-colour slab/veining/finish export photography**; surface clear **Pilot Slab Catalogue Brief**. | Directly answers international buyer question (*"Can specifiers trust veining, colour tone, honed vs polished sheen?"*) via color-checker workflow preview + `Export Specifier Shoot` CTA (`/contact?sector=stone`). |
| **`/industries/{fashion,food,education,events,sports}`** | Normalize nested `<main>` tags; fix `dtymagpoi` `401` assets on Food (`Sakhdi`, `ShakePlus` merged via `dm2cselvt`) & Events (`Kota`, `Boost`); unify Education pill border colors (`rgba(59,130,246,...)` blue bug fixed); add child-safeguarding/operational schedule note on Education and `24h` press-still turnaround SLA on Events; strip `₹2,00,000` unverified F&B case stat & `Sony A9 III` unverified Sports spec claim. | Every sector page must showcase `>= 1` working verified production asset AND route primary CTA to `/contact?sector=...` (removing raw `wa.me` primary override). |
| **`/industries/{realestate,jewellery}`** | Keep both routes live (`200`), clearly positioned as **`Commissioning Guide & Pilot Availability`** rather than pretending deep archives exist. Strip unverified `"118% more views / 32% faster"` FAQ copy from `realestate`; show concrete shoot protocol (tilt-shift/vertical perspective discipline, RERA accuracy for RE; focus-stacked reflection-controlled macro lighting for Jewellery). | Offer structured `Commission a Test / Flagship Launch Shoot` CTA (`/contact?sector=realestate|jewellery&intent=pilot`) with clear expectation setting. |
| **`/services`** | Group explicitly into: **1. Brand Films & Campaign Motion** (`#brand-films`), **2. Commercial, Architecture & Catalogue Photography** (`#commercial-photography`), **3. Hospitality Growth Campaigns *(Selective Add-On)*** (`#hotel-campaigns` with explicit 3-part fee split diagram: Production / Mgmt Fee / Ad Spend), **4. Agency Production Execution Partner** (`#agency-production` with white-label & dailies guarantees), **5. Scoped 1–2 Day Visual Sprint** (`#visual-sprint` for small properties). **Delete standalone `Website Design` card.** Show every mobile CTA (`<=767px`) cleanly! | Each section outputs concrete **Included Deliverables**, **Revision Limit (`2` rounds)**, **Usage Scope**, **Indicative Timeline**, and direct deep-linked brief button (`/contact?service=...`). |
| **`/studio`** | Unblock in `robots.txt`; restore working hero/BTS photography; harmonize geography badge (`Udaipur Studio & Production Base — Nathdwara, Rajasthan · Available Pan-India & International`); show `5` verified crew roles cleanly; remove `"100+"` claim; outline `4`-stage workflow (`Pre-Production -> Production -> Calibrated Post -> Usage Rights Handoff`). | Include explicit **For Agencies & Co-Productions** note & downloadable/viewable studio capability summary cleanly on `/studio`. |
| **`/contact`** | Dark obsidian surface (`#0B0B0C`) with crisp `#F5F2EB` nav/copy (`>=4.5:1` labels). **Form sits FIRST in DOM and mobile stack (`order-1`), details card SECOND (`order-2`).** Include `16px` fields, inline validation, conditional qualification fields, GST/invoice readiness trust bar, and direct `24–48h` business-day SLA box. | Handles `?intent=`, `?sector=`, `?service=` URL params to pre-select buyer track cleanly. |
| **`/legal/privacy-policy` & `/legal/terms`** | Remove nested `<main>`; update entity details cleanly; explicitly disclose **PostgreSQL enquiry database, transactional email provider, Vercel hosting/Analytics, Cloudinary/ImageKit CDN, and WhatsApp off-site jump**, state explicit retention timeline (e.g., `24` months active prospect records / deletion request email), and fix `"September 2026"`/contact email consistency. | Protects B2B procurement sign-off across India (DPDP Act 2023) & international export clients. |

---

## Section H. Complete Portfolio & Case Study System & Media Strategy

### 1. Standardized 13-Point Case Study Architecture
Every published `/vault/[slug]` entry renders these structured modules sequentially (with fallbacks defined in Section K if optional fields are empty):
1. **Header Metadata:** Title, Sector badge, Engagement Tag (`Client Commission` vs `Self-Initiated / Pilot`), Location, Shoot Year.
2. **Primary Visual Stage:** `1` high-impact film player *(click-to-play or muted poster loop)* OR lead calibrated gallery frame.
3. **Buyer Decision Context:** Single sentence stating **what commercial decision** the asset supported (e.g., *B2B export factory credibility*, *seasonal room campaign*, *annual admissions drive*).
4. **Commercial Brief:** Client challenge and business context (`2–3` short paragraphs).
5. **Production Constraints & Site Protocol:** Live guest ops, factory safety/dust lighting, campus safeguarding, or natural daylight windows.
6. **Execution & Visual Strategy:** Lighting, movement, lens/color philosophy written cleanly for brand managers & agency producers—avoiding empty camera flex.
7. **Sequential Curated Gallery (`4–8` plates):** Storyboard stills ordered as **Context -> Craft/Texture -> Detail -> Deliverable Usage**, never duplicate autoplaying MP4 loops.
8. **Deliverables & Specs Grid:** Final aspect ratios (`16:9` master, `9:16` reels, raw vs retouched TIFF/JPG count), master delivery formats, and duration.
9. **Commercial Licensing Scope:** Clear usage rights summary (`Digital/Web`, `OTA`, `Print Catalogue`, territory, duration).
10. **Named Crew & Verified Credits:** Explicitly credited studio roles (`Director`, `DOP`, `Post`, `Client Team`).
11. **Verified Outcome or Honest Status Flag:** Real client feedback or KPI ONLY with written proof; otherwise displays `Delivery Verified — Business outcome metrics internal to client`.
12. **Recirculation (`Next in [Industry]`):** `2` related verified projects so buyers stay inside the proof loop.
13. **Buyer-Specific Conversion CTA:** Context-matched next step (e.g., Marble buyers see *Commission Quarry Film & Slab Catalogue*).

---

### 2. Worked Real-Project Case Study Draft (`Prem Marble — Process Film` Upgrade)

*(Applies the 13-point architecture to an existing live verified project at `/vault/prem-marble-factory-film`, explicitly flagging every missing asset, permission, credit, and outcome required before publishing the upgraded commercial case.)*

- **URL:** `/vault/prem-marble-factory-film`
- **Project Identity:** Prem Marble *(verified in live `PROJECTS` & Cloudinary `hyycns4x`)* · Sector: **Marble & Natural Stone** · Type Badge: `Client Commission (Process Film)` · Location: `Rajasthan, India`
- **Verified Existing Media (`HTTP 200` on `hyycns4x`):**
  - Video: `https://res.cloudinary.com/hyycns4x/video/upload/q_auto,f_auto/Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD.mp4`
  - Existing Video Frame Grabs (`so_5`, `so_10`, `so_20`, `so_35` JPEGs) -> **AUDIT FINDING:** These `4` URLs are raw 1080p MP4 frame captures, NOT colour-calibrated architectural catalogue stills. Also rename/re-upload public ID cleanly (`prem-marble-process-film-1080p.mp4`) before SEO scaling.
- **Flagged Missing Inputs Before Full Case Sign-Off:**
  - `[MISSING PERMISSION]`: Written sign-off from Prem Marble management confirming public usage rights on studio portfolio, client quote attribution, and factory city label (Udaipur vs Kishangarh vs Rajsamand).
  - `[MISSING CREW CREDITS]`: Exact named roles among studio crew (`Karanveer`, `Pradhuman`, `Preet`, `Hiyan`, `Dev`), shoot days, and gear package used.
  - `[MISSING OUTCOME]`: No verified trade-inquiry count, distributor conversion, or export deck metrics available (`Not verified — additional access required`).
  - `[MISSING CATALOGUE PROOF]`: Zero still photographs of isolated, colour-calibrated slabs, vein book-matches, or honed/leathered finish macro textures (**Specify Pilot Shoot below**).

#### Ready-to-Use Draft Case Study Copy (Prem Marble)

> **Eyebrow:** `STONE & ARCHITECTURAL MATERIALS · PROCESS FILM · RAJASTHAN`  
> **H1:** `Prem Marble: Translating quarry scale and gangsaw precision for global stone buyers.`  
> **Lead Decision Summary:** Produced to give architectural specifiers, distributors, and international slab buyers transparent proof of manufacturing infrastructure, block selection discipline, and finishing consistency prior to factory visits.  
>
> **01. The Commercial Brief**  
> International marble importers and large project architects rarely award bulk orders from generic polished showroom photos alone. When sourcing from Rajasthan, institutional buyers need assurance on two fronts before flying in or approving containers: **manufacturing consistency at scale** and **authentic representation of natural stone character.**  
>  
> **02. Operational Execution & Lighting Strategy**  
> Filming inside active gangsaw, resin-line, and polishing bays introduces heavy water mist, stone slurry, overhead factory sodium lighting, and loud machinery. Our production approach prioritized industrial safety compliance, protective camera rigging, and natural mixed-temperature lighting balance—preserving realistic mineral grain, block scale, and workshop craftsmanship without over-stylized orange/teal color casts that obscure true stone tone.  
>
> **03. Sequential Visual Order (Proposed Presentation)**
> 1. **Frame 01 (Primary Player):** Master `1080p` Process Film (`Poster frame: 10s clean factory establishing shot` — plays ONLY on visitor click / desktop hover).
> 2. **Frame 02 (`so_5` / Upgraded Production Still):** Block quarry extraction / raw yard scale context shot.
> 3. **Frame 03 (`so_20` / Upgraded Production Still):** Gangsaw cutting & water-cooled processing accuracy.
> 4. **Frame 04 (`so_35` / Upgraded Production Still):** Edge finishing, quality check & export crating discipline.
> 5. **Slot 05–07 (`[HOLD — PENDING CATALOGUE PILOT SHOOT]`):** Dedicated 3-image slab showcase pair (`Matched Pair Veining`, `Calibrated White-Card Daylight Tone`, `Installed Architectural Detail`). *Keep slot unpublished cleanly via fallback until calibrated still shoot completes.*
>
> **04. Verified Scope & Deliverables Card**
> - **Delivered Format:** `1` Master Process Documentary Film (`16:9`, `1080p`) + Web-optimized delivery cut  
> - **Verified Outcome Status:** `Client commissioning film live and delivered. Commercial export inquiry metrics remain confidential to client.` *(Zero fabricated KPI claims.)*  
> - **Crew Credits:** `Production — 3dotcreatives` *(Pending individual role sign-off: Director / DOP / Editor)*  
> - **Usage License:** `Client Digital, Sales Presentation & Portfolio Showcase — Pending written archive confirmation`  
>
> **05. Buyer-Specific CTA Box**  
> *Headline:* `Sourcing or exporting marble blocks and slabs?`  
> *Body:* `Pair an industrial process film with true-to-colour digital slab photography engineered for architectural specifiers and export catalogues.`  
> *Primary CTA:* `Request a Stone Film & Slab Shoot Estimate` -> `/contact?sector=stone&intent=stone-catalogue`  
> *Secondary CTA:* `See Our Stone Capture Standards` -> `/industries/stone`

*(Note for Future Unreleased Shoots — Minimal Fillable Case Template: If client NDA blocks any specific visual or client name, developer template supports `status: 'anonymized_case'` displaying `[Confidential Hospitality Group — Udaipur, 2026]` + approved neutral frame crops rather than inventing unapproved brand names.)*

---

### 3. Media Audit & Replacement Plan + Technical Standards

#### Asset Migration Checklist (Zero `401` Launch Gate)

| Current Failing / Risky Assets | Count | Live Status / Defect | Target Verified Host & Action |
|---|---|---|---|
| `res.cloudinary.com/dtymagpoi/*` across `Hospitality` (`Chandravilla`, `Chomu`, `Alsisar`, `Justa`, `Radisson`, `Badnore`), `Food`, `Events`, `Sports`, `/studio` | **64 URLs** | **HTTP `401`** (`0 OK` live) | **Urgent P0:** Migrate active hospitality stills & reels onto verified working assets (`dkgzikfwu` embeds + `ik.imagekit.io/mrq87h9eg` verified hospitality gallery with client clearance), move `Sakhdi`/`ShakePlus` assets from working `dm2cselvt`/`h6dbnznrl` (`restaurentportfolio`), and re-export clean Event cuts from local source footage into single unified `3dotcreatives` production cloud (`dkgzikfwu` or new clean workspace). |
| `clothingportfolio/public/visuals/*.jpg` & `Eventportfolio` raw local JPEGs (`14.3MB–28.5MB`) | `10+` raw files | Uncompressed camera/RAW masters committed to git | **Never commit multi-MB raw JPEGs to git.** Transcode through Cloudinary/ImageKit automatic delivery (`f_auto,q_auto`) with strict max source export size `<= 2.5MB` (`2400px` long edge) for portfolio stills. |
| `ik.imagekit.io/mrq87h9eg/DJI_20260709175857_0010_D.JPG` (bare URL in `clothingportfolio`) | `1` URL | HTTP `400` (`check_clouds`) vs `200` with `?tr=` | Always inspect URL variants in CI check (`probe_media.mjs`); normalize ImageKit URLs cleanly and verify client permission for Fairmont aerials before migrating. |

#### Technical Delivery & Responsive Crop Specifications
- **Hero Video Budget:** Desktop muted reel loop `< 3.5MB` (H.264 High Profile, `1920×1080` or `1280×720`, `24/25fps`, `CRF 23`, zero audio track stripped via `-an`, fast-start `moov` atom at file head). Mobile (`<1024px`) serves **static crisp AVIF/WebP poster (`<= 180KB`)**; video only downloads if user clicks `Watch Reel` modal.
- **Gallery Stills:** Serve responsive `srcset` (`640w`, `1024w`, `1600w`), WebP/AVIF via `next/image`, quality `80–82`. Weight targets: Featured Hero poster `<= 220KB`, Gallery plate `<= 160KB`, Card thumb `<= 90KB`.
- **Aspect Ratios & Crops:** Lock `aspect-video` (`16:9`) for films, `aspect-[16/10]` for architectural/hotel Vault cards, `aspect-[4/5]` ONLY for Fashion/Lookbook portrait series (so tall portrait garments aren't decapitated by `16:9` crop). Never render `<img>` without explicit `width`/`height` or `fill` inside sized `aspect-*` box (`CLS <= 0.05`).
- **Preload Order:** Homepage hero `<Image priority fetchPriority="high" />` preloaded cleanly; ambient reel deferred (`preload="none"` until `requestIdleCallback` / post-paint on desktop `>=1024px`); below-fold gallery images use standard lazy loading.

#### Two Priority Pilot Shoot Creative Briefs (Closing Critical Proof Gaps)

1. **Pilot Shoot Brief 01 — Marble Calibrated Slab & Architectural Application Shoot (1 Day)**
   - **Goal:** Provide the missing proof needed to convert marble exporters (`Prem Marble`, Kishangarh/Udaipur exporters) beyond process films.
   - **Required Shot List (`12` Core Deliverables):**
     - `4` Flat-lit X-Rite ColorChecker-calibrated **full slab front elevations** (`Polished`, `Honed`, `Leathered`, `Book-matched pair` — neutral daylight `5500K` strobe, cross-polarized to control glare, true-white/grey reference swatch cropped cleanly at margin or noted in caption).
     - `4` Tight `1:1` **vein & crystalline grain macro stills** (`100mm` macro, zero heavy warm LUTs).
     - `2` Finished **architectural installation plates** (staircase/wall-cladding/lobby context shot showing real scale with furniture/person).
     - `2` Short `15s` **raking-light texture motion clips** showing sheen difference cleanly.

2. **Pilot Shoot Brief 02 — Hotel Suite & Common-Space Lighting Consistency Set (1–2 Days)**
   - **Goal:** Give luxury hotel marketing directors concrete proof of consistent room-to-room white balance, clean vertical architectural lines, and operational speed.
   - **Required Shot List (`16` Core Deliverables):**
     - `6` Consistent daylight + twilight interior suite elevations (`24mm` tilt-shift/perspective-corrected, identical exposure & white balance temperature across room tiers).
     - `4` F&B dining/bar atmosphere plates (tabletop + spatial mood matching brand tone).
     - `4` Exterior/pool/heritage facade twilight frames (`1` hero twilight shot + `3` morning sun detail studies).
     - `2` Coordinated room-to-experience smooth `30s` sequence clips + explicit **before/after pre-pro shotlist snippet** shown on `/industries/hospitality`.

---

## Section I. SEO Implementation Plan

### 1. Critical Technical SEO Fixes (Repo + Live Sync)

| Defect Found Live Today | Root Cause (`HEAD` vs Uncommitted) | Required Launch Fix |
|---|---|---|
| Live `robots.txt` blocks `/_next/` & `/studio/` and cites apex `3dotcreatives.in` | `HEAD` `app/robots.ts` blocks `/_next/` & `/studio/`; uncommitted edits fix this but are undeployed | Deploy clean `app/robots.ts`: allow `/`, `/_next/`, `/studio/`; disallow only `/api/`, `/admin/`, `/studio-preview/`; declare `Sitemap: https://www.3dotcreatives.in/sitemap.xml`; **remove non-standard `Host:` apex mismatch**. |
| `307` Temporary redirect `3dotcreatives.in/* -> www.3dotcreatives.in/*` | Vercel default domain redirect or apex setting | Configure **Permanent `308`/`301`** apex -> `https://www.3dotcreatives.in/$1` in Vercel Domains + force every internal canonical, OG URL, `sitemap.ts`, and `serviceSchema` to `https://www.3dotcreatives.in`. |
| Double brand suffix (`... — 3dotcreatives — 3dotcreatives`) | `HEAD` `seo.ts` appends `— 3dotcreatives` to already-branded page titles | Deploy fixed `lib/utils/seo.ts` template rule (`title.template: "%s — 3dotcreatives"`) and supply clean base strings on pages so no title duplicates brand name. |
| Duplicate sitemap `<loc>` URLs (`41` entries, `38` unique) & runtime `new Date()` | `projects.ts` duplicates `3` slugs; `sitemap.ts` loops over raw array with `new Date()` | Deduplicate `PROJECTS`, build canonical `Set` of slugs, use real project `updatedAt` / static release timestamps so Googlebot isn't fed artificial daily freshness noise. |
| `0` `<h1>` tags on live `/` (`y=0`) and `/industries/stone` (`h1s: []`) | `StoryCanvas` hides/defers text; `StoneJourney.tsx` renders only `<h2>` tags | Ensure server-rendered HTML on **every route** contains **exactly one descriptive `<h1>`**, and zero nested `<main>` tags across the 13 affected page files. |
| Hidden `-9999px` SEO spam & false `LocalBusiness` schema in uncommitted `/locations/*` | Copy-pasted doorway drafts (`app/locations/dubai` & `usa`) | Delete `app/locations/` prior to merge/deploy. Never hide text off-screen (`left: -9999px`). |
| Unindexed / empty `200` `/journal` & `/lab`; `3dotcreatives.com` wrong canonical in `restaurentportfolio` | Placeholder pages + detached satellite Vite build | `301` redirect `/journal` -> `/studio`, `/lab` -> `/services`; decommission `restaurentportfolio` after media salvage. |

### 2. Schema Markup Specification (`lib/utils/seo.ts`)
- **`/` (`Organization` + `WebSite`):** Name `3dotcreatives`, `url: https://www.3dotcreatives.in`, founder `Karanveer Singh Khinchi`, clean single office location (`Udaipur / Nathdwara, Rajasthan, IN`), **`areaServed`** (`India`, `United Arab Emirates`, `United States`), verified social `sameAs` URLs, `ContactPoint` (`+91-72969-02012`, remove false `"TollFree"` contactOption seen in `HEAD`!). *Note: Never emit `LocalBusiness` JSON-LD claiming physical street addresses in Dubai or the US unless real offices exist.*
- **`/services` (`Service` + `OfferCatalog`):** Separate `Commercial Film Production`, `Architectural & Hospitality Photography`, `Stone & Product Catalogue Production`, `Hotel Digital Campaign Management`, and `Agency Production Execution Services`.
- **`/vault/[slug]` (`CreativeWork` + `VideoObject` + `BreadcrumbList`):** Include `name`, `description`, `creator`, `thumbnailUrl` *(verified HTTP 200 image only!)*, `contentUrl` *(verified MP4)*, `uploadDate`. Drop unverified `FAQPage`/`geoQA` outcome stats until client outcomes are permissioned.

### 3. Search Intent Observations & Keyword-to-Page Mapping

Live commercial search checks confirm high-intent Indian production queries cluster around concrete craft + regional hubs (*"luxury hotel photography and videography studio India"*, *"commercial film production house Udaipur Rajasthan"*, *"marble granite photography videography Kishangarh Udaipur"*, *"architectural interior photographer India"*, *"commercial video production studio India"*), where competitors like `MN Photography` actively rank local Udaipur service pages using structured deliverables + FAQs, while broader production leaders (`IndieVisual`, `VGC`) convert corporate buyers with explicit process/budget transparency.

| Priority Keyword Cluster | Primary Buyer Intent | Target URL | Primary `<h1>` / `<title>` Focus |
|---|---|---|---|
| **Commercial production studio Udaipur / Rajasthan / Pan-India** | Agency producers & brands needing regional or full-service studio | `/` & `/studio` | *Title:* `3dotcreatives — Commercial Film & Photography Studio, Udaipur` |
| **Luxury hotel photography & brand films India / Rajasthan** | Hotel GMs, resort owners & hospitality marketing teams | `/industries/hospitality` | `<h1>Hotel & Resort Film and Photography Built for Brand Consistency.</h1>` |
| **Marble, natural stone film & slab catalogue photography (Udaipur / Kishangarh / Export)** | Marble quarry owners, factory directors & stone exporters | `/industries/stone` | `<h1>Marble & Natural Stone Films Paired with Calibrated Slab Catalogues.</h1>` |
| **Resort direct-booking content & paid campaign management** | Resort owners & hospitality groups seeking integrated growth | `/services#hotel-campaigns` | Scoped section H2 inside `/services` (`Content Production + Paid Acquisition, Separated Transparently`) |
| **Production partner / commercial film crew Rajasthan** | Outstation agencies hiring trusted on-set crew | `/services#agency-production` | Scoped section H2 (`On-Ground Production Crew & Executive Execution in Rajasthan`) |
| **Fashion lookbook, residential school campus film, F&B production** | D2C apparel founders, school trusts, restaurant launches | `/industries/{fashion,education,food,events}` | Dedicated sector `<h1>` aligned strictly to authentic deliverable specs |
| **Real estate architecture photography / Jewellery macro shoots** *(Awaiting flagship cases)* | Property developers & luxury jewellers | `/industries/{realestate,jewellery}` | Honest pilot positioning: architectural perspective discipline / reflection-controlled macro |

### 4. Local vs. International Visibility Strategy
- **Local & National India (Immediate Capture):** Dominate Udaipur, Nathdwara, Kishangarh, Jaipur, Jodhpur, and Pan-India B2B production search cleanly via `/studio`, `/industries/hospitality`, `/industries/stone`, and `/services`, beating local competitors (e.g., `MN Photography`) on technical reliability (`0` broken frames, `0` iframe form drops) and enterprise case depth.
- **UAE & USA Export / Commissioning Reach (Credible Without Doorway Spam):** Communicate international readiness cleanly in copy on `/studio`, `/industries/stone` (export specifier angle), `/industries/hospitality`, and `Organization.areaServed` (`IN`, `AE`, `US`)—following **Will Pryce's** authentic model. Hold dedicated regional landing routes (`/locations/uae`, `/locations/usa`) until `>= 2` delivered, permissioned regional productions can anchor them truthfully.

---

## Section J. Conversion & Business Growth Architecture

### 1. Structured Project Intake & Qualification Logic (`/contact`)

Replaces `ContactForm.tsx`'s unlabelled dark-on-dark fields and generic WhatsApp links with one clean dynamic form supporting pre-selection via query parameters (`?intent=`, `?sector=`, `?service=`):

| Field Name | Requirement | Control Type & Validation | Purpose / Qualification Rule |
|---|---|---|---|
| `buyerTrack` | **Required** | Radio Cards: `Commission Production (Film / Stills)` · `Hotel Content + Paid Campaigns` · `Agency Execution Partner` · `Short Visual Sprint / Unsure` | Sets conditional fields and assigns immediate internal routing tag. |
| `industry` | **Required** | `<select>` (`Hospitality`, `Marble & Stone`, `Fashion & Apparel`, `Education`, `Food & Culinary`, `Events`, `Real Estate`, `Jewellery`, `Agency / Multi-Sector`) | Routes proof references & production coordinator checklist. |
| `fullName` | **Required** | Text (`2–100` chars), `<label htmlFor>` bound | Personal accountability. |
| `companyOrProperty` | **Required** | Text (`2–120` chars) | Separates real commercial buyers from anonymous testing. |
| `email` | **Required** | Email format regex + MX sanity | Primary route for formal written scope & PDF estimates. |
| `phoneOrWhatsapp` | **Optional** *(Required if WhatsApp reply toggled)* | Tel (`+country code`, `7–20` chars) + `Reply Preference` toggle (`Email` vs `Phone/WhatsApp`, modeled on *Shoot 'n' Freeze*) | Respects corporate vs founder comms style without losing written trail. |
| `projectCityOrRegion` | **Required** | Text (`Udaipur`, `Mumbai`, `Dubai`, etc.) | Allows immediate travel/logistics estimation. |
| `budgetBracket` | **Required** | `<select>` brackets *(exact INR/USD floors confirmed by Founder prior to launch — placeholder brackets below)*:<br>• `Under [Founder Starter Floor]` -> triggers soft inline scope notice pointing to `1–2 Day Visual Sprint` or Partner Referral<br>• `[Tier A: Standard Sprint]`<br>• `[Tier B: Multi-Day Production]`<br>• `[Tier C: Multi-Property / Export Suite]`<br>• `Agency Day-Rate / Custom RFP` | Filters low-margin all-inclusive monthly expectations **before** founder call booking. |
| `campaignSpendConfirmation` | **Conditional Required** *(only when `buyerTrack === 'hospitality_campaign'`)* | Checkbox + Monthly Media Spend Band (`Pass-through ad spend paid directly to Meta/Google, separate from studio fee`) + `Who handles daily guest reservation calls?` input | Prevents small properties from assuming studio absorbs ad spend or guarantees hotel room conversions without reservations staff. |
| `targetTimeline` | **Required** | `<select>` (`Urgent < 3 weeks`, `1–2 months`, `Quarterly / Planning`) | Enables realistic crew availability filtering. |
| `projectBrief` | **Required** | `<textarea>` (`20–2,000` chars) with helper prompt (`What decision must these visuals support, how many spaces/SKUs, and where will assets run?`) | Captures commissioning context cleanly. |

- **WhatsApp Policy:** Keep secondary WhatsApp quick-chat anchor inside footer & secondary contact utility card (`+91 72969 02012`), passing `?text=Hello%203dotcreatives...`. **Hard Governance Rule:** WhatsApp link clicks log `whatsapp_click` as an intent micro-event only; **never count WhatsApp clicks as submitted leads** unless logged manually by staff after verifying company, scope, and budget fit.

---

### 2. Proposed Buyer Experience Walkthroughs *(Design Verification — Not Live Executed Tests)*

> **Label:** *The two end-to-end flows below represent proposed target-state system behavior to verify in Staging QA. They do not describe historical production tests already run.*

#### Proposed Walkthrough A — Luxury Hotel Group Brand Team (Production-Only Happy Path)
1. **Entry (`/` or Search -> `/industries/hospitality`):** Marketing Director searches `"luxury hotel film photography India"` or arrives via outbound pitch link. Hero displays instant `<h1>` and `Hospitality & Resorts` card without a black waiting screen.
2. **Proof Exploration (`/industries/hospitality` -> `/vault/chomu-palace`):** Buyer scans `Rooms & Suites`, `F&B`, and `Architecture` segmented tabs *(all images HTTP `200`, `0` `401` failures)*, reads `Zero Guest Disruption` on-set protocol, and inspects `/vault/chomu-palace` showing deliverables (`1` brand film + `24` stills), commercial usage rights, and real crew credits.
3. **Conversion CTA (`/contact?sector=hospitality&intent=production`):** Buyer clicks `"Request Hospitality Production Estimate"`. On `/contact`, form renders immediately at top of viewport with pre-selected `Commission Production` & `Hospitality`, `>= 4.5:1` readable labels, and optional NDA note.
4. **Backend Persistence (`POST /api/enquiries` -> `201 Created`):** Server validates via Zod, generates `idempotencyKey`, inserts `enquiry` (`status: 'submitted'`) + `notification_outbox` (`status: 'pending'`) inside one DB transaction, returns HTTP `201` with reference `3DC-20261210-4821` and auto-confirmation summary.
5. **Follow-Up:** Outbox worker dispatches structured brief email to `Founder / Executive Producer (Karanveer)` within `30s`; producer confirms `24–48h` business-day estimate call and moves ticket to `qualified` once scope/dates verify.

#### Proposed Walkthrough B — Marble Exporter + Simulated Email Outage Failure Path
1. **Entry & Proof (`/industries/stone` -> `/vault/prem-marble-factory-film`):** Export Director reads restored `<h1>` explaining both quarry/factory documentary proof AND true-to-colour slab & veining photography; inspects `Prem Marble` process film frame + calibrated slab pilot specification card; clicks `"Request a Stone Film & Slab Shoot Estimate"`.
2. **Transient Downstream Email Outage (Failure Mode Triggered):** Buyer completes brief (`sector=stone`, `intent=stone-catalogue`, submits cleanly). Next.js Route Handler commits the `enquiry` row and `notification_outbox` row to Postgres successfully—then initial synchronous/immediate email handoff call to Resend returns **HTTP `503 Service Temporarily Unavailable`**.
3. **Graceful Visitor Experience:** Because database persistence **succeeded before notification dispatch**, `/api/enquiries` STILL returns **HTTP `201 Created`** (`emailStatus: 'queued_retry'`)! Visitor sees clean confirmation banner: *"Brief received and safely logged — Reference `#3DC-20261210-9104`. Our team responds within 24–48 business hours."* Zero false error message, zero lost brief.
4. **Staff Discovery & Duplicate Prevention:**
   - Outbox row updates to `attempts = 1, next_retry_at = now() + 60s, last_error = '503 Resend timeout'`.
   - Scheduled worker retries cleanly (`1m -> 5m -> 15m -> 1h -> 6h`). After `3` consecutive failures, backup webhook posts sanitized alert (`"Pending Outbox Alert: 3DC-20261210-9104 — open /admin/enquiries"`) to internal Slack/founder channel.
   - If the visitor hits browser Refresh or double-clicks Submit on an identical `idempotencyKey`, server detects conflict and returns original `200`/`201` receipt `3DC-20261210-9104` **without creating duplicate DB rows**.

---

## Section K. Full-Stack Technical Implementation Contract

### K1. Existing Repository System & Stack Choice (`d:\3dotcreatives`)

- **Current Verified Runtime:** `Next.js 16.3.0` (`App Router`), `React 19.2.8`, `Tailwind CSS v4`, `TypeScript`, `Lenis 1.3.25`, `Framer Motion 12.43.0`, `GSAP 3.15.0`, `Zustand 5.0.14`, `@vercel/analytics 2.0.1`, deployed on Vercel (`bom1` Mumbai edge observed).
- **Entry Points & State:**
  - `app/layout.tsx`: loads `DM_Sans` + `DM_Serif_Display`, injects `organizationSchema()`, renders `<CustomCursor />`, `<SearchOverlay />`, `<Navbar />`, `<main id="main-content">{children}</main>`, `<Footer />`.
  - `app/page.tsx`: mounts only `<StoryCanvas />` (`components/story/*`), leaving `components/sections/*` orphaned.
  - `lib/data/projects.ts`: static in-code TypeScript array (`24` objects, `21` slugs). No CMS connected (`0` Sanity/Supabase usage despite installed `@sanity/client`, `next-sanity`, `@sanity/image-url`, `@supabase/supabase-js`).
  - `app/api/`: **Does not exist.** `components/contact/ContactForm.tsx` posts straight from browser to external Formspree (`https://formspree.io/f/moveeged`).
  - `next.config.ts`: configures `AVIF/WebP` and security headers; **`redirects()` is missing**.
- **Architectural Recommendation (Stay on Next.js `16.3.0`, Do NOT Rewrite Framework):**
  - Moving off Next.js `16.3.0` + Vercel adds weeks of migration overhead without commercial return. Instead:
    1. Keep Vercel Next.js `16.3.0` App Router as unified frontend + API layer (`Route Handlers` + `proxy.ts`).
    2. Use **`@supabase/supabase-js`** *(already installed!)* connected to a managed Supabase PostgreSQL instance ONLY for **transactional enquiries, outbox, and admin triage** initially (Phase 1 keeps portfolio data cleanly in validated typed TypeScript `lib/data/*` synced via CI script—avoiding half-baked Sanity CMS overhead for a small crew publishing `<1` project/week). Add headless Sanity (`next-sanity`, already in `package.json`) **only** when monthly publishing frequency exceeds ~3–4 multi-media case studies/month.
    3. **Dependency Pruning (`package.json`):** Keep `lucide-react`, `@supabase/supabase-js`, `zod`, `react-hook-form`, `@hookform/resolvers`. Remove unused `@sanity/client`, `next-sanity`, `@sanity/image-url`, duplicate `phosphor-react`, and evaluate stripping `gsap`/`lenis` weight where pure CSS transitions handle reveals cleanly.

---

### K2. Content & Publishing Model (Entities, Validation & Fallbacks)

#### Minimum Relational Data Contract (TypeScript / Postgres Schema)

| Entity | Required Identifiers & Core Fields | Relationships & Publishing Controls | Missing-Media / Failure Fallback |
|---|---|---|---|
| **`Industry`** | `slug` (PK), `name`, `shortTitle`, `status` (`active` \| `pilot`), `heroHeadline`, `buyerSummary`, `checklistItems[]` | `1:N` -> `Project`, `ServiceOffer` | Pilot industries (`realestate`, `jewellery`) display calibrated craft spec cards without faking client grids. |
| **`ServiceOffer`** | `slug` (PK), `tier` (`lead` \| `selective_addon` \| `supporting` \| `sprint`), `title`, `anchorId`, `deliverables[]`, `exclusions[]`, `revisionCap`, `ctaIntent` | `M:N` -> `Industry` | Never hides CTA below `<768px`. |
| **`Project`** | `id` (UUID), `slug` (unique PK), `title`, `clientName`, `clientVerifiedPermission` (boolean), `location`, `year`, `engagementType` (`commission` \| `pilot` \| `self_initiated`), `industrySlug` (FK), `deliverableTypes[]` (`film` \| `photography` \| `catalogue` \| `campaign`), `brief`, `approach`, `deliverablesSummary[]`, `usageRights` (`commercial_full` \| `digital_only` \| `pending_clearance`), `outcomeText`, `outcomeVerified` (boolean), `status` (`draft` \| `preview` \| `published` \| `archived`), `featuredOrder`, `updatedAt` | `1:N` -> `MediaAsset`, `M:N` -> `Credit`, `1:N` -> `SlugAlias` | If `mediaAssets.filter(verified).length === 0` or `clientVerifiedPermission === false` -> auto-withheld from live index at build check (prevents broken live cards). Never shows `outcomeText` if `outcomeVerified === false` (prints `"Delivery verified — internal metrics confidential"`). |
| **`MediaAsset`** | `id`, `projectSlug` (FK), `kind` (`video` \| `image`), `url` (validated HTTPS), `posterUrl` *(mandatory when `kind === 'video'`)*, `altText`, `aspectRatio` (`16:9` \| `16:10` \| `4:5` \| `1:1`), `cropFocalPoint` (`center` \| `top` \| `custom`), `role` (`hero` \| `gallery_sequence` \| `thumb`), `sortOrder`, `lastHttpStatus` (`200` \| `401` \| etc.), `rightsStatus` (`cleared` \| `pending` \| `expired`) | `N:1` -> `Project` | If gallery video fails OR `reducedMotion` active -> renders verified crisp `<Image src={posterUrl} />`. Excludes expired/non-200 URLs at CI verification time. |
| **`Credit`** | `id`, `projectSlug` (FK), `personName`, `role` (`Director` \| `DOP` \| `Editor` \| `Colorist` \| `Client`), `isInternalCrew` (boolean), `sortOrder` | `N:1` -> `Project` | Omits role row if unverified (`never prints placeholder fictional staff`). |
| **`SlugAlias`** | `oldSlug` (PK), `targetSlug` (FK), `httpCode` (`301`) | Maps renamed/merged projects (`shake-plus` -> `shakeplus-sports`) | Prevents dead links across external social/email shares. |
| **`Enquiry`** | `id` (UUID), `referenceCode` (`3DC-YYYYMMDD-XXXX`, unique), `idempotencyKey` (UUID, unique), `buyerTrack`, `industrySlug`, `fullName`, `companyOrProperty`, `email`, `phone`, `replyPreference`, `city`, `budgetBracket`, `timeline`, `brief`, `campaignMediaConfirmed`, `reservationsOwner`, `sourcePage`, `status` (`submitted` \| `qualified` \| `proposal_sent` \| `won` \| `referred` \| `archived`), `createdAt`, `expiresAt` (`createdAt + 24 months`) | `1:N` -> `NotificationOutbox` | Read-only protected via `/admin/enquiries` (internal basic auth / Supabase Auth). |

#### Example Validated Project Record & Page Consumption
```json
{
  "id": "proj_prem_marble_01",
  "slug": "prem-marble-factory-film",
  "title": "Prem Marble — Process Film",
  "clientName": "Prem Marble",
  "clientVerifiedPermission": false,
  "engagementType": "commission",
  "industrySlug": "stone",
  "deliverableTypes": ["film"],
  "location": "Rajasthan, India",
  "year": 2025,
  "status": "published",
  "usageRights": "pending_clearance",
  "outcomeVerified": false,
  "outcomeText": null,
  "mediaAssets": [
    {
      "role": "hero",
      "kind": "video",
      "url": "https://res.cloudinary.com/hyycns4x/video/upload/q_auto,f_auto/Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD.mp4",
      "posterUrl": "https://res.cloudinary.com/hyycns4x/video/upload/so_10/q_auto/f_jpg/Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD.jpg",
      "altText": "Prem Marble industrial gangsaw block cutting floor",
      "aspectRatio": "16:9",
      "cropFocalPoint": "50% 45%",
      "rightsStatus": "cleared",
      "lastHttpStatus": 200
    }
  ],
  "credits": [
    { "personName": "3dotcreatives Studio Crew", "role": "Production", "isInternalCrew": true }
  ],
  "updatedAt": "2026-12-04T00:00:00Z"
}
```
- **Page Consumption:** `/` `FeaturedWork` reads `title`, `clientName`, `industrySlug`, `posterUrl`, `altText` | `/vault` Filter Bar reads `industrySlug`, `deliverableTypes`, `engagementType` | `/vault/[slug]` Case Hero renders `hero.url` (click-to-play on desktop) / `posterUrl` (poster & mobile fallback), Specs Box reads `location`, `deliverablesSummary`, `usageRights` + displays neutral fallback text whenever `outcomeVerified === false` | `/sitemap.ts` reads `slug` (`unique Set`) + `updatedAt`.

#### Draft / Preview / Publish Workflow
1. Author marks new/updated entry `status: 'preview'` and sets assets.
2. Founder reviews live build on password-protected Vercel Preview / Next.js `draftMode()` route (`/api/preview?slug=...&secret=...`, blocked by `X-Robots-Tag: noindex`).
3. Founder confirms client permission (`clientVerifiedPermission: true`), credits, and rights status -> flips `status: 'published'` in git PR.
4. CI build step runs HTTP `200` verification script against every published `MediaAsset.url` + `posterUrl`; build fails automatically if any asset returns `>= 400`.

---

### K3. End-to-End Enquiry Flow Contract (`POST /api/enquiries`)

- **Flow Path:** `Browser (ContactForm.tsx)` -> `Next.js 16 Route Handler (app/api/enquiries/route.ts — uncached dynamic POST)` -> `Zod Schema + Turnstile Verify + Rate Limiter` -> `Postgres Transaction (insert enquiries + notification_outbox)` -> `Transactional Email Worker (Resend / Postmark)` -> `Named Assignee (Founder Karanveer / Coordinator)`.
- **Security, Bot & Duplicate Protections:**
  1. Invisible **Cloudflare Turnstile** verification + hidden `website_url` honeypot (must stay empty).
  2. Per-IP sliding rate limit (`max 5` valid submissions per `15 min` window via `proxy.ts`/KV or Supabase check -> `429 Too Many Requests`).
  3. Client generates `idempotencyKey` (`crypto.randomUUID()`) per form session, stored cleanly in `sessionStorage` so retries on unstable mobile connections return original saved receipt instead of creating duplicate entries.
  4. Accessible Form Validation: focus scrolls automatically to first invalid field, binds `aria-invalid="true"` + `aria-describedby` to high-contrast `#FF7A70` helper text, displays `role="alert"` summary.

#### Example Fictional Request & Server Responses
```http
POST /api/enquiries HTTP/1.1
Content-Type: application/json
Idempotency-Key: 9b2d8e4a-14f8-4b70-9c42-48f31d219e88

{
  "buyerTrack": "production_commission",
  "industry": "stone",
  "fullName": "Raghavendra Rathore",
  "companyOrProperty": "Aravalli Export Stone Pvt. Ltd.",
  "email": "raghavendra@aravallistone-example.in",
  "phone": "+91 98290 00001",
  "replyPreference": "email",
  "projectCityOrRegion": "Kishangarh, Rajasthan",
  "budgetBracket": "tier_b_production",
  "targetTimeline": "1_2_months",
  "projectBrief": "Need colour-calibrated catalogue photography for 24 exotic quartzite slabs plus 1 factory finishing film prior to Middle East trade show.",
  "turnstileToken": "0.test-token",
  "honeypot": ""
}
```
- **Success Response (`201 Created`):**
```json
{
  "ok": true,
  "referenceCode": "3DC-20261204-1042",
  "emailStatus": "dispatched",
  "assignedRole": "Executive Producer (Karanveer Singh Khinchi)",
  "expectedReplySla": "24-48 business hours",
  "savedAt": "2026-12-04T11:30:05Z"
}
```
- **Validation Error (`422 Unprocessable Entity`):**
```json
{
  "ok": false,
  "error": "Validation failed",
  "fieldErrors": {
    "email": ["Please enter a valid business email address."],
    "projectBrief": ["Please describe your project scope in at least 20 characters."]
  }
}
```
- **Duplicate / Timeout Recovery:** If visitor's phone loses LTE right after clicking Submit (client `AbortController` `12s` timeout), UI preserves typed values in `sessionStorage` and offers one-tap `"Retry Submission"` reusing the same `Idempotency-Key`. Server matches `idempotency_key` in DB (`200 OK` replay of `"referenceCode": "3DC-20261204-1042"`), guaranteeing zero double-booking or duplicate staff alerts.

---

### K4. Specific Failure Case Walkthrough & 7-Step Staging Acceptance Test

#### Failure Case: Database Storage Succeeds (`201`), Email Provider Fails (`503`)
1. **Trigger:** Next.js Route Handler successfully executes Postgres transaction inserting `enquiries` + `notification_outbox` (`status: 'pending'`), then invokes `resend.emails.send(...)` which rejects (`503 Service Unavailable` / network timeout).
2. **Route Handler Action:** Updates `notification_outbox` row (`status: 'retry_scheduled'`, `attempts: 1`, `next_retry_at: now + 60s`, `last_error: 'Resend 503'`) and returns **HTTP `201 Created`** (`"emailStatus": "queued_retry"`, `"referenceCode": "3DC-..."`).
3. **Visitor Screen:** Displays the exact calm receipt (`#3DC-...`) plus optional reassurance: *"Your brief is confirmed and saved. If you don't see our confirmation email shortly, quote `#3DC-...` on WhatsApp or email hello@3dotcreatives.in."*
4. **Staff Recovery:**
   - Staff views pending/unsent briefs immediately in password-protected `/admin/enquiries` *(reads directly from `enquiries LEFT JOIN notification_outbox`)* sorted newest-first.
   - Vercel Cron (`*/5 * * * *` -> `GET /api/internal/retry-outbox` protected by `CRON_SECRET`) processes overdue `retry_scheduled` rows (`1m, 5m, 15m, 1h, 6h`).
   - If `attempts >= 3`, job writes `status: 'dead_letter'` and fires secondary lightweight backup alert (Slack/Discord incoming webhook with **only** `referenceCode` & industry — zero PII!) so founder responds even if email DNS fails all day.

#### Staging Acceptance Test Suite *(Safe Public Inspection — Zero Fake Production Leads)*
1. **Test 1 — Read-Only Render Audit:** Load `/contact` in headless Chromium (`1440×900` & `390×844`) — assert form appears above contact sidebar on `390px`, `0px` horizontal overflow, all `<label htmlFor>` match inputs, contrast check `>= 4.5:1`.
2. **Test 2 — Client Validation Guard:** Submit empty form cleanly without network request; assert accessible error summaries + focus on first input.
3. **Test 3 — Synthetic Happy Path (`NODE_ENV` Staging DB):** Submit payload with `staging` Turnstile test key + test flag (`testMode: true` if allowed only on staging env); verify `201` receipt `3DC-...`, database row exists, confirmation sent strictly to `staging-sink@3dotcreatives.in` mailbox (**never production sales address**).
4. **Test 4 — Simulated Email Provider `503`:** Configure staging mock flag (`MOCK_EMAIL_FAIL=true` on Staging Vercel Preview only); submit valid test payload; verify API still returns `201` (`queued_retry`), row appears inside Staging `/admin/enquiries`, turn off mock flag, trigger retry cron endpoint, verify mail clears `status: 'sent'`.
5. **Test 5 — Double-Submit / Idempotency:** Replay exact `POST` payload twice with identical `Idempotency-Key`; confirm DB holds `COUNT(*) = 1` row and response matches initial receipt.
6. **Test 6 — Honeypot & Rate-Limit Block:** Populate hidden `website_url` -> verify silent rejection / `400` without outbox dispatch; send `6` rapid requests -> verify `6th` returns `429`.
7. **Test 7 — Cleanup:** Purge synthetic staging rows after sign-off; **on live `www.3dotcreatives.in`, inspect DOM and HTML attributes ONLY (`read-only`) — never execute form submits on production endpoints during audits.**

---

### K5. Data Handling, Security & Analytics Hygiene

- **Collected Fields & Destinations:** Contact details & briefs (`name`, `email`, `phone`, `company`, `brief`, `budgetBracket`, `industry`) flow strictly `Browser TLS -> Next.js Serverless Function -> Supabase Postgres (RLS enabled, server service_role access only) -> Email Delivery Provider -> Authorized Studio Coordinator`.
- **Owner Retention Decision Required:** Confirm **24-month active retention** on un-won enquiries (auto-anonymize PII after `24` months, retaining only anonymous `industry` + `budgetBracket` demand stats) and establish one deletion mailbox (`privacy@3dotcreatives.in` or unified `hello@`).
- **Environment Secrets (Vercel Env Vars — Zero Client Exposure):** `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` *(server-only, never `NEXT_PUBLIC_`)*, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `CRON_SECRET`, `ADMIN_PANEL_PASS` (or Supabase Magic Auth for `/admin/enquiries`).
- **Analytics PII Exclusion Contract:** Configure `@vercel/analytics` `beforeSend` (or custom wrapper) + UTM strip rules so `fullName`, `email`, `phone`, `company`, `projectBrief`, and arbitrary free-text search/query parameters (`?q=...`, `?name=...`) **never** transmit to analytics or browser error trackers. Track strictly coarse taxonomy events: `{ event: 'enquiry_submitted', industry: 'stone', track: 'production', status: 'ok' }`.

---

### K6. Media Performance & Core Web Vitals Budgets

> *Measured Live Baseline Status: No Lighthouse CLI or Vercel Real-User CWV logs were supplied (`Not verified — additional access required.`). Observed live headless browser defects today include `64` HTTP `401` blocked requests on `dtymagpoi`, `0` visible hero assets at `y=0` on `/`, `2` simultaneous MP4 downloads inside `/vault/[slug]`, `142px` mobile horizontal overflow, and unoptimized `14.3–28.5MB` source assets in local satellite repos.*

| Template | Proposed Max Initial Page Weight | Max Hero Image / Video Weight | Proposed Targets (Good 75th-pct Mobile) | Loading Order & Fallback Behavior |
|---|---|---|---|---|
| **Homepage (`/`)** | `<= 1.4 MB` JS+CSS+media on initial mobile paint | Poster `<= 180 KB`; Desktop ambient loop `<= 3.5 MB` (deferred post-LCP) | `LCP <= 2.2s`, `INP <= 150ms`, `CLS <= 0.05` | Preload hero `<Image priority>`, inline critical fonts via `next/font`, render SSR `H1` + CTAs synchronously. Reduced-motion or mobile skips MP4 preloads completely. |
| **Work Index (`/vault`)** | `<= 1.8 MB` above-fold grid | Thumb `<= 90 KB` each (`640w` WebP/AVIF) | `LCP <= 2.2s`, `CLS <= 0.05` | `loading="eager"` first `4` visible cards, lazy below fold; hover-video loads `<video>` lazily only on desktop hover focus. |
| **Case Study (`/vault/[slug]`)** | `<= 2.2 MB` initial load *(excluding streamed video once user clicks Play)* | Poster `<= 200 KB`; Storyboard stills `<= 160 KB` each (`6–8` stills) | `LCP <= 2.4s`, `CLS <= 0.05` | **Single hero player** (`preload="metadata"`), static poster first; eliminate second competing autoplaying MP4 in `CaseStudyMedia`. Slow-network (`saveData` / `2g`/`3g` hint) skips background preloading cleanly. |
| **Contact (`/contact`)** | `<= 550 KB` total | `0` hero video | `LCP <= 1.5s`, `INP <= 100ms`, `CLS = 0` | Zero heavy animation bundles loaded on `/contact`. |

**Measurement Conditions:** Test production build (`next build && next start`) + Vercel Preview in headless Chrome DevTools using `Slow 4G` (`1.6 Mbps`, `150ms` RTT) & `4x CPU throttle` on `390×844` mobile and `1440×900` desktop (`3` cold runs each), **separately** from post-launch field CrUX / Vercel Speed Insights data.

---

### K7. Migration, Release & Rollback Plan

1. **Redirects (`next.config.ts`):**
   ```ts
   async redirects() {
     return [
       { source: '/vault/shake-plus', destination: '/vault/shakeplus-sports', permanent: true },
       { source: '/journal', destination: '/studio', permanent: true },
       { source: '/lab', destination: '/services', permanent: true },
       { source: '/locations/:path*', destination: '/contact', permanent: true },
     ]
   }
   ```
   *(Pair with Vercel Domain apex rule `308`: `https://3dotcreatives.in/* -> https://www.3dotcreatives.in/$1`.)*
2. **Staging Indexing Gate (`proxy.ts` — Next.js `16.3.0` convention):** Set `X-Robots-Tag: noindex, nofollow, noarchive` on every non-production `VERCEL_ENV !== 'production'` deployment plus HTTP Basic Auth / Vercel Deployment Protection so staging links never enter Google search results.
3. **CI / Pre-Merge Release Checklist & Named Owners:**
   - **Lead Developer:** Passes `next typegen && npm run build`, zero TypeScript errors, `check-media-200.mjs` passes (`0` non-`200` media URLs), Staging 7-step acceptance test passes.
   - **QA / Frontend Lead:** Playwright desktop (`1440×900`) + mobile (`390×844`) verifies `0px` horizontal overflow across `/`, `/vault`, `/services`, `/studio`, `/industries/*`, `/contact`, and visible CTAs on mobile `/services`.
   - **Founder (`Karanveer`):** Signs off on verified client list, removes unapproved quotes/logos, confirms unified contact email & studio location naming, approves minimum budget bands.
4. **Immediate Rollback Triggers (Post-Deploy `0–72h` Monitoring):**
   - Trigger instant Vercel **Promote Previous Stable Production** rollback OR temporary maintenance bypass if: (a) `/api/enquiries` error rate `>= 5%` (`5xx` DB failure), (b) any homepage/Vault asset fails with HTTP `>= 400`, OR (c) Google Search Console / `curl` check shows `noindex` accidentally pushed to production root.

---

## Section L. Prioritised Developer Task Register

### 1. Consolidated Backlog Table

| ID | Page / Area | Existing Problem | Recommended Solution | Business Impact | Priority | Implementation Complexity | Dependencies | Acceptance Criteria |
|---|---|---|---|---|---|---|---|---|
| **T-01** | **CDN / Media Assets** (`projects.ts`, `/studio`, `/vault`, Food, Events, Hospitality) | `64 / 64` `res.cloudinary.com/dtymagpoi` assets return **HTTP `401`** live; satellite assets sit unsorted (`14–28.5MB` raw JPEGs locally). | Restore/migrate all active hospitality, food (`dm2cselvt`), event, sports, and studio media onto single clean Cloudinary/ImageKit CDN; add pre-build `check-media-200.mjs`. | Restores 100% broken visual credibility across flagship verticals instantly. | **P0** | **Medium** | Founder CDN login + client clearance check | CI script reports **`0` URLs >= 400** across all live `PROJECTS`, `/studio`, and `/industries/*`. |
| **T-02** | **Homepage** (`app/page.tsx`, `StoryCanvas.tsx`, `components/sections/*`) | Opens to black `0`-media viewport (`opacity: 0`), `0` `<h1>` in initial DOM, `700vh` scroll trap, unclickable `Scene11_Work` `<div>` cards. | Remove `StoryCanvas` from `/`; assemble modular editorial homepage (`HeroEditorial` + `BuyerRouter` + `FeaturedWork` + `IndustriesPreview` + `ServicesTierSplit` + `StudioStrip` + `ContactAnchor`). | Converts executive buyers in `< 3` seconds; restores initial HTML `H1` & links. | **P0** | **Medium–High** | T-01 (working hero/card media) | Initial SSR HTML holds `1` `<h1>`, crisp LCP `<Image priority>`, `0` hidden work cards, and clean mobile CTA above fold. |
| **T-03** | **Global Mobile & CSS** (`globals.css`, `Footer.tsx`, `VaultClient.tsx`, `services/page.tsx`) | `142px` horizontal mobile overflow; `.services-cap-cta { display: none }` hides all 5 mobile CTAs; `.footer-nav-cols` & `.vault-art` class hooks missing; cursor hidden globally. | Remove `cursor: none !important`, delete `.services-cap-cta` mobile hide rule, add Tailwind grid classes directly in `Footer` & `VaultClient`, clamp container widths (`min-width: 0`, `overflow-x: clip`), wrap Vault pills. | Unblocks every phone visitor on `/services` & `/vault`. | **P0** | **Low–Medium** | None | Playwright mobile (`390×844`) measures `document.documentElement.scrollWidth <= 390` across every route; all 5 Service CTAs visible. |
| **T-04** | **Contact Form & API Backend** (`ContactForm.tsx`, `contact/page.tsx`, new `/api/enquiries` + Postgres) | Direct browser Formspree call (`moveeged`) with no validation, retry, or outbox; dim `10px` labels (`rgba(255,255,255,0.3)`) without `<label htmlFor>`; details stack above form on mobile. | Build accessible structured form (mobile `order-1`), `>=13px` labels (`>=4.5:1`), `16px` inputs, buyer-track routing, and `POST /api/enquiries` -> Supabase Postgres + `notification_outbox` + cron retry + `/admin/enquiries`. | Stops silent lead loss, qualifies budget/spend early, guarantees email outage recovery. | **P0** | **High** | Supabase Postgres & Resend API env keys | All 7 Staging Acceptance Tests pass including simulated `503` email recovery & duplicate idempotency check. |
| **T-05** | **Navigation & Accessibility** (`Navbar.tsx`, `layout.tsx`, 13 route files) | `Industries` omitted from Nav; `/contact` renders dark nav text on dark background; Search (`⌘K`) invisible; mobile drawer lacks `inert`/focus trap/`Escape`; nested `<main>` on 13 routes; `Stone` has `0` `<h1>`. | Add `Industries` + visible Search button to Navbar, pass explicit `navVariant="dark" \| "light"`, lock accessible drawer, strip duplicate `<main>` from 13 pages, restore `<h1>` on `/industries/stone` and strip `StoneJourney` pin. | Fixes screen-reader landmarks, dark-page contrast, Search discovery, and Stone SEO. | **P0** | **Medium** | None | Automated Axe audit reports `0` nested `<main>`, `0` missing `<h1>`, passing contrast on `/contact`, and full keyboard nav. |
| **T-06** | **SEO Hygiene, Claims Audit & Repo Cleanup** (`projects.ts`, `seo.ts`, `robots.ts`, `sitemap.ts`, `app/locations/*`) | Uncommitted `/locations/*` holds `-9999px` spam text & fake GCC claims on USA page; `robots.txt` blocks `/_next/` & `/studio/` live; `projects.ts` repeats `3` slugs; fake quotes/ROI (`₹2L`, `118%`, `100+`, `Shri Radhe` under Hospitality). | Delete untracked `app/locations/`; deploy fixed `robots.ts` & `seo.ts`; deduplicate `PROJECTS` + `sitemap.ts` + `301` aliases in `next.config.ts`; purge unverified stats, logos, and `Website Design` card; fix `Prem`/`Stone` copy. | Eliminates Google spam risk, broken canonical signals, and enterprise diligence distrust. | **P0** | **Medium** | Founder sign-off on verified client list & HQ copy | `live_probe` equivalent on staging verifies `0` duplicate sitemap URLs, clean `<title>`, `robots.txt` allows `/studio/` & `/_next/`, `0` unverified claims. |
| **T-07** | **Vault & Case Study Rebuild** (`VaultClient.tsx`, `/vault/[slug]`, `CaseStudyMedia.tsx`) | Card titles hidden (`opacity: 0`); `CaseStudyPage` + `CaseStudyMedia` autoplay same MP4 twice; `<details>` hides specs; missing Industry/Format filter parity. | Always display card titles/tags cleanly, remove duplicate autoplay video in `CaseStudyMedia`, render 13-point structured case specs & buyer CTAs, ship unified dual-axis filter (`Industry` × `Deliverable`). | Makes portfolio usable on touch devices and improves case conversion clarity. | **P1** | **Medium** | T-01, T-06 | `19` deduplicated cases render cleanly; click-to-play video never starts two simultaneous streams. |
| **T-08** | **Hospitality & Stone Buyer Upgrades** (`/industries/hospitality`, `/industries/stone`, `/services`) | `/industries` hides `stone`/`food`/`events`/`education`; `Stone` dismisses showroom slab stills; `Hospitality` blends campaigns & production; WhatsApp overrides primary CTAs. | Reveal active industries on `/industries`; build `Rooms/F&B/Architecture` hospitality tabs + separate `#hotel-campaigns` & `#agency-production`; publish calibrated slab shoot specs on `/industries/stone` alongside factory film. | Aligns sector pages directly with high-ticket hotel, stone-export, and agency buyers. | **P1** | **Medium** | T-05, Pilot Shoot scheduling | Both buyer walkthroughs cleanly execute end-to-end across industry -> case -> structured intake. |
| **T-09** | **Satellite Consolidation & Decommission** (`5` external `.vercel.app` deployments) | `EVNTR.LIVE` fake team, `3dotcreatives.com` wrong canonical, `919876543210` dummy numbers, `mgobzzoe` vs `moveeged` Formspree split. | Export clean working hospitality/food/education assets to unified CDN; verify client permissions; configure `301` redirects from `.vercel.app` deployments to `www.3dotcreatives.in/industries/*` or tear down; clean repo bloat. | Ends split authority and contradictory identities permanently. | **P1** | **Medium** | T-01, Vercel account access | External satellite domain matrix resolves cleanly to `www.3dotcreatives.in` or `410/removed`; zero fake crew profiles remain indexed. |
| **T-10** | **Analytics Privacy, Staging Guard & Deps Trim** (`package.json`, `proxy.ts`, `@vercel/analytics`) | Unused Sanity/Phosphor deps bundled; zero `proxy.ts` staging `noindex`; custom events unconfigured for PII safety. | Add `proxy.ts` staging `noindex` + auth gate; strip `PII` from `@vercel/analytics` `beforeSend`; prune unused `package.json` packages (`@sanity/*`, `phosphor-react`). | Tightens bundle size, compliance under DPDP/GDPR, and clean reporting. | **P2** | **Low** | Supabase/Resend stack lock | Build bundle audit shows clean dependency tree; staging headers return `X-Robots-Tag: noindex`. |
| **T-11** | **Pilot Content Capture & Deferred Phase-2 Expansion** | Missing calibrated marble slab stills (`Prem`/`RK`), missing hotel multi-room daylight consistency proof, `0` verified RE/Jewellery cases, `/journal` & `/lab` empty. | Execute **Pilot Shoot 01 (Stone Slabs)** & **02 (Hotel Suites)**; hold `/journal`, `/lab`, and `/locations/uae|usa` behind proof threshold (`301` redirected at launch). | Closes biggest actual commercial buyer proof gaps honestly. | **P3** | **Offline Production** | Founder shoot budget & client site access | Pilot assets verified `200`, uploaded, and wired cleanly into Stone/Hospitality/Vault showcases. |

---

### 2. Minimum Viable Launch vs. Deferred Scope & Blocking Owner Decisions

- **Minimum Viable Launch (Must Ship Together — Weeks 1–2):** `T-01` through `T-08` (Zero `401` CDN assets, clean SSR editorial Homepage, `0px` mobile overflow + visible Service CTAs, unified Nav + dark/light contrast fix, deduplicated Vault/sitemap + stripped unverified claims + deleted `/locations/*`, transactional `/api/enquiries` + outbox email retry + staging tests, cleaned Stone/Hospitality/Services positioning).
- **Can Wait Immediately Post-Launch (`Weeks 3–6`):** `T-09` external `.vercel.app` domain shutdowns/redirects *(as soon as verified assets migrate to main CDN)*, `T-10` dependency pruning refinement, `T-11` executing Pilot Shoots (`Stone Calibrated Slabs`, `Hotel Suite Consistency`, `1` Jewellery macro test, `1` Real Estate shoot), authoring real technical articles (`/journal`), and gated UAE/USA landing pages *(only after `>=2` verified regional shoots deliver)*.
- **Founder Owner Decisions Needed Before Developer Sprint Begins (`4` Yes/No Inputs):**
  1. Confirm canonical sender/inbox email (`hello@3dotcreatives.in` vs `team@3dotcreatives.in`) and primary phone (`+91 72969 02012` vs removing `917340045580`).
  2. Supply exact **INR/USD floor brackets** for `/contact` budget dropdown (`Under [Starter Floor]`, Tier A/B/C) and hourly/day cost figures inside Formulas A & B.
  3. Audit current `PROJECTS` client list (`Chandravilla`, `Chomu`, `Alsisar`, `Justa`, `Radisson`, `Badnore`, `RK Marble`, `Prem Marble`, `DivyaMatrika`, `Charvi`, `Shri Radhe`, `Sakhdi`, `ShakePlus`, `SSS Campus`, `Kota`, `Boost Culture`, plus `Fairmont`/`Lords`/`KALJO`/`Srijanam`): mark each `Written Permission Confirmed` vs `Permission Pending` vs `Remove`.
  4. Approve Supabase + Resend account provisioning for `/api/enquiries` persistence and transactional notification delivery.

---

## Section M. Final Quality Assurance Checklist

- **Content, Rights & Integrity**
  - [ ] Zero invented ROI percentages, unverified revenue lifts (`₹2L`, `340%`, `118%`), `"100+"` contradictions, fictional crew names, or unapproved client logos remain in DOM or JSON-LD.
  - [ ] Every published project shows exact verified client credit status (`Commission` vs `Pilot`) and usage/outcome flag cleanly.
  - [ ] HQ naming (`Udaipur Studio & Production Base — Nathdwara, Rajasthan`) and single studio email/phone remain identical across Header, Footer, `/studio`, `/contact`, Legal pages, and Schema.
- **Media & Performance**
  - [ ] Automated build check confirms `100%` of `PROJECTS`, `/studio`, and `/industries/*` images & videos return **HTTP `200`/`206`** (`0` `401`/`400`/`404`).
  - [ ] Zero duplicate simultaneous `autoPlay` MP4 instances on `/vault/[slug]`.
  - [ ] Mobile viewport (`<1024px`) serves static AVIF/WebP hero posters (`<= 180KB`) without unsolicited background video preloads; `prefers-reduced-motion` pauses all ambient video.
- **Mobile (`390×844`) & Accessibility**
  - [ ] `scrollWidth <= clientWidth` (`0px` overflow) confirmed on `/`, `/vault`, `/services`, `/industries`, `/industries/*`, `/studio`, `/contact`.
  - [ ] All `5` Service Enquire buttons render and tap cleanly on `<768px` phones.
  - [ ] `/contact` renders form first on phones, inputs `>= 16px`, labels `>= 13px` with `>= 4.5:1` contrast and `<label htmlFor>` bindings, and visible dark-page header contrast.
  - [ ] Zero nested `<main>` elements across all routes; exactly `1` visible `<h1>` per page (including `/` & `/industries/stone`).
  - [ ] Native OS cursor restored globally; mobile nav sheet handles `Escape`, `inert`, and focus restoration.
- **SEO, Crawlability & Redirects**
  - [ ] Live `https://www.3dotcreatives.in/robots.txt` allows `/_next/` and `/studio/` and points `Sitemap:` to `https://www.3dotcreatives.in/sitemap.xml`.
  - [ ] Apex `3dotcreatives.in` issues permanent `308`/`301` redirect to `www.3dotcreatives.in`.
  - [ ] No duplicated brand suffixes (`— 3dotcreatives — 3dotcreatives`) or duplicated `<loc>` sitemap URLs; `/journal`, `/lab`, `/vault/shake-plus` redirect permanently cleanly; `app/locations/` deleted.
- **Enquiry Persistence & Security**
  - [ ] Staging 7-step acceptance suite passes cleanly, verifying Postgres save -> simulated Resend `503` recovery -> cron retry -> `/admin/enquiries` queue -> `Idempotency-Key` duplicate guard.
  - [ ] Browser `@vercel/analytics` payload inspected in DevTools Network confirming zero email/phone/brief PII transmission.
  - [ ] Staging preview domains enforce `X-Robots-Tag: noindex, nofollow`.

---

## Section N. Post-Launch Measurement Plan

### 1. KPI Governance Framework

| KPI | Event / CRM Status Definition | Denominator | Data Source | Owner | Cadence | Decision It Informs |
|---|---|---|---|---|---|---|
| **Media & Site Uptime** | `%` of core assets/routes returning HTTP `200/206` | Total published production URLs & route entries | Nightly synthetic HTTP monitor + Vercel Logs | Lead Developer | Daily automated alert / Weekly spot-check | Catches Cloudinary/CDN token/billing expiry (`401`) before prospects hit broken galleries. |
| **Qualified Lead Rate** *(Production vs Campaign Split)* | Count of DB enquiries moved from `submitted` -> **`qualified`** (`status = 'qualified'`) | Total valid non-spam `submitted` briefs | Postgres `enquiries` / `/admin/enquiries` (`segmented by buyerTrack`) | Founder / Prod. Coordinator | Weekly review | Evaluates whether Buyer Path selector & budget floor filter out low-margin retainer noise. |
| **Proposal Issuance Speed & Volume** | Median hours `createdAt -> proposal_sent` & total **`proposal_sent`** count | Total `qualified` enquiries | Postgres timestamps + studio estimate log | Founder | Weekly | Verifies adherence to promised `24–48h` business-day response SLA. |
| **Commercial Win Rate & Contribution** | Count & value of **`won`** projects (`signed SOW + deposit cleared`) | Total `proposal_sent` (split by Industry & Track) | Accounting / Invoice tracker linked to `referenceCode` | Founder | Monthly | Guides which vertical justifies next Pilot Shoot investment or paid acquisition testing. |
| **Outbox Delivery Health** | Count of `notification_outbox` rows reaching `attempts >= 2` or `dead_letter` | Total enquiries inserted | Postgres `notification_outbox` query | Lead Developer | Daily monitor | Identifies email provider throttling or DNS/DMARC drift immediately. |
| **Intent Diagnostics (Non-KPI)** | Case study scroll depth, `sector_cta_click`, secondary `whatsapp_click` | Sector landing sessions (`sans PII`) | `@vercel/analytics` coarse event logs | Founder + Dev | Bi-weekly / Monthly | Shows which industry pages stall between proof inspection and brief form arrival. |

### 2. Two Mandatory Operating Rules for Low-Volume B2B Measurement
1. **Small-Sample Brief Review Rule (`n < 30` Enquiries / Month):** At boutique studio lead volumes (`~5–25` commercial briefs/month), conversion percentage swings (`e.g. 20% -> 10%`) are statistically meaningless noise. **Never redesign forms or pivot positioning from `%` ratios alone when monthly volume is below `30` briefs:** instead, **read every individual `submitted` and `referred` brief line-by-line during Monday founder review** to diagnose exact budget, timing, or missing-proof mismatches.
2. **Strict Separation of Client Guest Leads vs. 3dotcreatives Studio Prospects:** For any active **`#hotel-campaigns`** client engagement, guest room/wedding reservation inquiries generated by the hotel's ad account live exclusively inside the **client's separate reservation sheet/CRM** and **never** mix into 3dotcreatives' internal `enquiries` table or agency conversion counts.

---

*End of Blueprint — Ready for Founder Monday Decision Sign-Off and Tuesday Developer Sprint Kickoff.*
