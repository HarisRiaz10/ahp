# AHP IT Navigator website: UI and conversion blueprint

Audited 4 December 2026 on the local build (`localhost:5173`): desktop 1536×639 in Chrome, phone 390×844 in headless Chrome. The demo form was walked to step 7 and not submitted. File paths are relative to `src/`.

## 0. Verdict

The site is clean, readable and passes text contrast. It does not yet sell. Four things cost the most:

1. On a phone, the main button is off screen. A decorative graphic fills the space above the headline.
2. The hero spends its lead paragraph on modules that do not exist yet.
3. There is no product picture and no proof anywhere.
4. The demo request takes seven screens.

### Measured

| Check | Result |
|---|---|
| Phone: top of primary CTA | y = 827 of 844 px. 17 px visible |
| Phone: page length | 5,125 px (6.1 screens) |
| Desktop: page length | 2,852 px (4.5 screens), 537 words |
| Desktop: modules section | 1,162 px, 41% of the page. 5 of its 7 cards are "Coming soon" |
| Text contrast | 5.1:1 to 16:1. Passes |
| Control borders (`#cfc8ae`) | 1.5:1 to 1.7:1. Fails the 3:1 non-text minimum |
| Placeholder text (`#9aa49d`) | 2.57:1. Fails |
| Touch targets under 44 px | Header links 36, back link 37, footer links 20, form privacy link 15 |
| Form | No `name` or `autocomplete` on fields; errors not announced (no live region) |
| Motion | Short 150–250 ms transitions only. Nothing sluggish. No `prefers-reduced-motion` rule |

## 1. First five seconds

| Question | Today | Fix |
|---|---|---|
| Who is it for? | Not said | Name IT and security teams in the subheading |
| What problem? | Implied by "See your whole network" | Name devices, vulnerabilities and licenses in the H1 |
| What outcome? | "Fix what matters first" (good) | Keep the idea; add "ready for audit" |
| Primary action | "Request a Demo" appears in header and hero | Keep one filled style; remove "Login" from the hero |
| Credibility | Abstract dots, no screen, no company, no security facts | Product preview, "Built by Al Hilal Projects", security facts |

"Login" beside the primary CTA serves existing users at the exact spot meant for prospects. It stays in the header and footer. The earlier UI audit asked for the hero button to read "Login"; replacing it with "See how it works" changes that decision.

## 2. Design system

The requested green, emerald and gold direction replaces today's beige, teal and brown. **Open point:** the logo is navy `#003461` and cyan `#2aaadb`, which will clash. Recommended: a single-colour logo in `#04211A` on light surfaces and white on dark. The brand owner must approve it. If they refuse, keep the logo on pure white only and never beside emerald fills.

### Colour tokens (`styles/tokens.css`)

```css
:root {
  --green-950: #04211a;   /* headings, dark bands */
  --green-900: #06342a;   /* dark cards */
  --emerald-700: #047857; /* primary CTA: white text 5.48:1 */
  --emerald-800: #065f46; /* hover/pressed: 7.68:1 */
  --emerald-500: #10b981; /* accent on dark only: 6.69:1 on 950 */
  --emerald-100: #d1fae5;
  --emerald-50:  #ecfdf5;
  --gold-500: #c9a227;    /* on dark, or fills with 950 text: 7.01:1 */
  --gold-700: #7a5c0b;    /* gold text on light */
  --gold-50:  #fbf5e0;

  --bg: #f7faf8;
  --surface: #ffffff;
  --surface-sunken: #eef4f1;
  --text: #0b1f19;            /* 16.32:1 on bg */
  --text-secondary: #3b4f48;  /* 8.33:1 */
  --text-muted: #566a62;      /* 5.19:1 on sunken */
  --text-on-dark: #ffffff;
  --text-on-dark-muted: #b7cdc4; /* 10.13:1 on 950 */
  --border: #dce7e1;          /* dividers, card edges */
  --border-control: #6f857c;  /* inputs, checkboxes, outline buttons: 3.94:1 */
  --focus: #047857;           /* on dark sections use gold-500 */
  --danger: #b42318; --danger-bg: #fef3f2;
  --success: #067647; --success-bg: #ecfdf3;
}
```

Gold is for one thing per screen: the "Coming soon" tag, or one highlight on a dark band. Never body text on white in `--gold-500`.

Status: Available = `--emerald-800` on `--emerald-50`. Coming soon = `--gold-700` on `--gold-50`.

### Type

One family: Inter. Remove Fraunces and the italic headline; it reads editorial, not security software, and costs a font download.

| Role | Desktop size/line | Phone | Weight, tracking |
|---|---|---|---|
| Display (H1) | 56/60 | 36/42 | 700, -0.025em |
| H2 | 36/44 | 28/34 | 700, -0.02em |
| H3 | 20/28 | 18/26 | 600 |
| Lead | 18/28 | 17/26 | 400 |
| Body | 16/26 | 16/26 | 400 |
| Small | 14/22 | 14/22 | 400 |
| Eyebrow | 13/18 | 12/16 | 600, 0.08em, uppercase |

### Space, shape, depth

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section padding: 96 desktop, 64 tablet, 56 phone.
- Container 1200 px; gutters 32 (20 on phone); 12 columns, 24 gap.
- Radius: controls 8, cards 12, panels 16, pills 999.
- Shadows: `sm 0 1px 2px rgb(4 33 26/.06)`, `md 0 8px 24px -12px rgb(4 33 26/.18)`, `lg 0 24px 48px -24px rgb(4 33 26/.28)`.
- Buttons: 48 px high (44 in header), 24 px side padding, 600 weight, full width under 480 px.
- Inputs: 48 px high, 16 px text (prevents iOS zoom), 1 px `--border-control`.
- Focus: `outline: 2px solid var(--focus); outline-offset: 3px`.

## 3. Layout problems and replacements

| # | Where | Problem | Replacement |
|---|---|---|---|
| L1 | `pages/Home/Home.module.css:256-257` | `.heroArt { order: -1 }` pushes copy and CTA down on phones | Delete the rule. Preview goes under the buttons |
| L2 | `pages/Home/NetworkGraphic.tsx` | Decoration with no information | `ProductPreview` (section 5) |
| L3 | `pages/Home/Home.tsx:13-20` | Eyebrow wraps to two lines on phone; lead is 6–7 lines | New copy, section 4 |
| L4 | `components/NavBar/NavBar.tsx` | "Home" duplicates the logo; two pills side by side; bordered back button competes with CTA | Nav: Modules, How it works, Security, Login, [Request a demo]. Restyle back link as 13 px text, no border; keep its label, arrow and position |
| L5 | `Home.module.css` `.moduleGrid` | Seven equal cards give unbuilt features most of the space | Two large "Available" cards with a UI crop each, then a five-item roadmap row (5 columns desktop, list on phone). All seven stay visible |
| L6 | `Home.module.css` `.stepGrid` | Six dense paragraphs, jargon first | Architecture diagram plus six one-line steps with "Technical detail" disclosure |
| L7 | Home | No security, proof or FAQ section | Add, section 4 |
| L8 | `pages/RequestDemo/RequestDemo.tsx:26` | The page's H1 renders at 12 px; button sits below the fold at 639 px high | Two-column layout at ≥960 px: H1 and "what you'll see" left, form right |
| L9 | `RequestDemo.module.css:82,158,166,214,221,240,275,308` | Faint borders and placeholders | `--border-control`; placeholder `--text-muted` |
| L10 | Footer and header links | Targets 15–37 px | `min-height: 44px; display: inline-flex; align-items: center` |

### New page order

1. Header
2. Hero with product preview
3. Security facts strip
4. What you can do today (modules 1–2)
5. Roadmap (modules 3–7)
6. How it works (diagram)
7. Security and data handling
8. How to buy
9. FAQ
10. Closing CTA
11. Footer

## 4. Copy, line by line

Only publish claims the product can show. Items marked **[confirm]** need an owner's yes.

### Header
`Modules` · `How it works` · `Security` · `Login` · button `Request a demo` · text link `← Back to Al Hilal Projects`

### Hero
| Element | Current | New |
|---|---|---|
| Eyebrow | Unified IT asset, cybersecurity & compliance management platform | IT asset and vulnerability management |
| H1 | See your whole network. Fix what matters first. | Know every device. Fix the risks that matter. |
| Lead | AHP IT Navigator is a unified IT security… on the roadmap. | AHP IT Navigator helps IT and security teams find the devices on their network, scan them for vulnerabilities, check software licenses and report it all for audit. |
| Primary | Request a Demo | Request a 30-minute demo |
| Secondary | Login | See how it works |
| Under buttons | none | Tailored to your environment · No slides · No commitment |

### Security facts strip
- `Outbound-only connections. No inbound firewall ports.`
- `You approve every device before it joins your inventory.`
- `Scan credentials are encrypted at rest.`
- `Built by Al Hilal Projects.`

### Available today
H2: `What you can do today`

**Card 1: Know what you own**
`Discover servers, laptops, printers, firewalls and switches. Approve them into one inventory and see which software licenses are expired, over-deployed or under-used.`
Link: `See discovery in a demo`

**Card 2: Know what's exposed** **[confirm: authenticated and container scanning]**
`Scan hosts, web apps and container images. Findings are ranked by CVSS severity and how critical the asset is, then exported as a PDF report.`
Link: `See scanning in a demo`

The scanner project's README still lists authenticated OpenVAS lab checks as open and Trivy as off by default. Until confirmed, use: `Scan hosts and web apps.`

### Roadmap
H2: `Next on the same platform`
Lead: `These five modules are not available yet. Tell us which one you need and we'll keep you posted.` **[confirm: someone will follow up]**

| Name | Line |
|---|---|
| Penetration testing validation | Manual testing to confirm which findings are exploitable. |
| SIEM | Central logs and security event monitoring. |
| PAIM | Privileged accounts with quarterly access reviews. |
| GRC and threat management | Risk and framework tracking, including ISO 27001, SOC 2 and CIS. |
| AI Security Advisor | Plain-language explanations and next steps for each finding. |

Each carries the tag `Coming soon`.

### How it works
H2: `From first scan to audit report`

| Step | Title | One line | Disclosure ("Technical detail") |
|---|---|---|---|
| 1 | Connect | Install a collector and a scanner node inside your network. | One-time registration tokens. Outbound only. Scanner node runs on Linux. |
| 2 | Discover | New and changed devices appear in a review queue. | Ping, ARP and port checks. |
| 3 | Approve | Decide what counts as an asset and how critical it is. | Asset type and criticality 1–5. |
| 4 | Inventory | Collect software and patch status; check licenses nightly. | SSH or WinRM with your credentials; SNMP for network gear. |
| 5 | Scan | Run scans now or on a schedule. | OpenVAS, Nuclei, Trivy. External domains need proof of ownership. |
| 6 | Act and report | Work the highest risk first and download the PDF. | Statuses: open, resolved, false positive, accepted risk, with reasons. Resolved findings reopen if detected again. |

### Security and data handling
H2: `Built for a network you have to protect`
- **Nothing listens.** `The collector and scanner node start every connection. You open no inbound ports.`
- **You stay in control.** `A discovered device is not an asset until someone approves it.`
- **Credentials are protected.** `Stored encrypted. The scanner node does not save scan credentials to disk.`
- **Every decision leaves a record.** `Finding status changes keep who, when and why.`

### How to buy **[confirm: pricing may be published]**
H2: `A setup fee, then a subscription`
`We scope your environment on a demo call, then quote a one-time configuration charge and a monthly or annual subscription.`
Button: `Request a quote` → `/request-demo`

No prices, tiers or "starting at" figures until approved.

### FAQ
| Question | Answer |
|---|---|
| Do I need an agent on every device? | No. A collector on your network handles basic discovery. Reading software and patch data needs credentials for the target devices. |
| Do I have to open firewall ports? | No inbound ports. The collector and scanner node connect outward. |
| Can it scan my public domains? | Yes, after you prove you own them. |
| What reports do I get? | PDF vulnerability reports. |
| Where is our data hosted? | **[confirm: self-hosted, private cloud and hosted options]** |
| Which modules can I use now? | Asset discovery, inventory and license management, and vulnerability assessment with patch compliance. The rest are coming soon. |
| What happens after I request a demo? | We reply within one business day to agree a time. **[confirm this is met]** |

### Closing CTA
H2: `See it on your own network`
Lead: `30 minutes on your environment: what we'd discover, how we'd scan it and what the report looks like.`
Button: `Request a demo` · under it: `7 quick questions` (use `2 short steps` after the form change)

### Proof (add only when real)
No testimonials, logos, counts or certifications exist in the material reviewed, so none are written here. Collect, with written permission: one pilot quote with name and role; one before/after number from a pilot; certifications actually held. Mentioning ISO 27001 or SOC 2 as a mapping target is not a certification; never show their badges.

### Page titles
- Home: `AHP IT Navigator | IT Asset and Vulnerability Management`
- Demo: `Request a Demo | AHP IT Navigator`

## 5. Demo request flow

### Two steps instead of seven
Fields and backend payload stay the same.

| Step | Heading | Fields | Button |
|---|---|---|---|
| 1 of 2 | Where should we reach you? | Work email*, Full name*, Company* | `Continue` |
| 2 of 2 | Tailor your demo (all optional) | Device count, interests, preferred day, job title, phone, notes | `Request my demo` |

Field attributes: `name="name" autocomplete="name"`, `name="email" autocomplete="email"`, `name="organization" autocomplete="organization"`, `autocomplete="organization-title"`, `autocomplete="tel"`.

### Microcopy
| State | Copy |
|---|---|
| Name empty | Enter your full name. |
| Email empty | Enter your work email. |
| Email invalid | Check the email address. It should look like name@company.com. |
| Company empty | Enter your company name. |
| Phone invalid | Use digits, spaces, +, ( ), - or . only. |
| Sending | Sending your request… |
| Failed | We couldn't send your request. Your answers are still here. Try again or email info@alhilalprojects.com. |
| Success title | Request received |
| Success body | Thanks, {first name}. We'll email {email} within one business day to agree a time. |
| Success link | See how it works |
| Reassurance | We only use your details to arrange the demo. Privacy Policy |
| 404 | Page not found. Check the address or go to the home page. |

### Behaviour fixes
- `DateChipPicker.tsx:10-42` offers today and weekends (Saturday 5 and Sunday 6 were offered). Start tomorrow, skip the weekend of the sales team's region **[confirm]**.
- Add `aria-pressed` to device-count and date chips.
- Add `role="alert"` to error text and link it with `aria-describedby`; set `aria-invalid`.
- Move focus to the step heading on each step change.
- Keep answers in `sessionStorage` so a refresh doesn't erase them; clear on success.

## 6. Graphics

All are HTML or inline SVG. No stock images.

| Asset | Spec | Placement |
|---|---|---|
| `ProductPreview` | 560×400 panel, white, radius 16, shadow lg. Left: pending devices (3 rows, Approve button). Right: findings by severity bar and top 3 findings with risk score. Visible label `Sample data`. Documentation IP addresses (192.0.2.x). Replace with a real screenshot of a demo tenant when available | Hero |
| Module crops | 480×270 each: license findings (expired, over-deployed, under-used); findings table | Module cards |
| `FlowDiagram` | Boxes: Your network [Collector, Scanner node] → arrow labelled `outbound HTTPS` → AHP IT Navigator [Inventory, Findings, Reports] → Your team. Arrows point outward only. Stacks vertically under 768 px. `role="img"` with a text description | How it works |
| Report preview | First page of a sample PDF, labelled `Sample report` | Beside closing CTA |

Do not use `AHP Dashboard.png`: it shows unbuilt modules as "Active", contains typos and what appears to be a person's name.

## 7. Motion

| Element | Trigger | Motion | Duration, easing | Reduced motion |
|---|---|---|---|---|
| Button | hover / press | background change; press `translateY(1px)` | 150 ms ease-out | colour only |
| Module card | hover, focus-within | `translateY(-2px)`, shadow sm→md | 180 ms `cubic-bezier(.2,.8,.2,1)` | border colour only |
| Section content | 20% in view, once | opacity 0→1, `translateY(8px)`→0. Never on the hero | 320 ms same curve | none |
| Preview rows | page load, once | fade in, 60 ms stagger, max 3 | 240 ms | none |
| Flow arrows | in view, once | stroke draw | 900 ms ease-in-out | drawn |
| FAQ | click | native `<details>`, chevron rotate | 180 ms | instant |
| Form step | Continue / back | opacity and 12 px horizontal shift | 200 ms ease-out | instant |
| Progress bar | step change | width | 250 ms (already) | instant |
| Header | scroll > 8 px | add shadow sm | 150 ms | instant |

No parallax, looping animation, autoplay carousel or counting numbers. Content must be visible if JavaScript or the observer fails.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## 8. Roadmap

### Quick wins (high impact, low effort)

| Task | Done when |
|---|---|
| Delete `order: -1` on `.heroArt` | At 390×844 the whole primary button is visible without scrolling |
| New hero copy; hero secondary becomes "See how it works" | Lead is 3 lines or fewer on desktop; no unbuilt module named in the hero |
| Control borders and placeholders | Borders ≥3:1, placeholders ≥4.5:1 |
| 44 px touch targets | No link or button under 44 px high on phone |
| `autocomplete`, `name`, `role="alert"`, `aria-pressed` | Browser autofill works; screen reader announces errors and selection |
| Date picker | No past, same-day or weekend chips |
| Reduced-motion rule | Present and verified with the OS setting on |
| Confirm scanning claims | Scanner owner signs off, or wording is reduced |

### Core redesign and copy

| Task | Done when |
|---|---|
| New tokens and Inter-only type | No old hex values or Fraunces left; logo decision recorded |
| Header | Anchor links work; one filled button |
| `ProductPreview` | Visible beside the H1 at ≥960 px, below buttons on phone, labelled as sample |
| Modules and roadmap layout | All seven visible; available ones take at least 60% of the combined height |
| `FlowDiagram`, security, FAQ, buying sections | Copy matches section 4; every **[confirm]** resolved or removed |
| Two-step form | Same payload accepted by the backend; completes in under 60 seconds |
| Page length | Under 5 screens on phone |

### Polish and motion

| Task | Done when |
|---|---|
| Motion table | Durations match; reduced-motion shows final states |
| Self-host Inter | No request to Google Fonts; privacy page updated |
| Analytics (privacy-friendly) | Events: `cta_click`, `demo_step`, `demo_submit`; privacy page updated first |
| `Organization` and `SoftwareApplication` JSON-LD | Passes a structured-data validator; no ratings or prices |
| Lighthouse (phone) | Accessibility ≥95, performance ≥90, LCP < 2.5 s |

## 9. Decisions (answered 4 December 2026)

These override anything above that assumed otherwise. The site has since been rebuilt to match; the measurements in section 0 describe the old build.

1. Main buyers: ERP companies in the Gulf region.
2. The logo may be recoloured for the green palette.
3. Real screenshots of the product may be shown (the site uses sample data).
4. Two ways to buy: a one-time fee or a monthly subscription. No prices are published.
5. Authenticated and container scanning are ready to sell.
6. The site sells one product.

Changed after review: the audience is organizations of any industry, worldwide (replacing Gulf ERP companies); the colours now match the product app (navy and blue, replacing green and gold), pages use the full screen width, and the pricing section was removed.
