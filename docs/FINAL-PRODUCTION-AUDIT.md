# Final production website audit

**14 December 2026 · Step 8.2 · https://www.niolaterapia.com**

## 1. Executive summary

The live GitHub Pages deployment corresponds to local `main`. All 20 production sitemap pages returned direct HTTPS 200 responses and passed the technical indexability checks. No broken internal link, fragment or referenced asset was found in the crawl. Both empty blog indexes were excluded and all six draft article routes returned 404.

No critical finding was identified within scope. The highest-priority outstanding check is owner verification of form delivery. The browser displayed both languages’ success and error messages when the audit intercepted form requests. The audit sent no request to Formspree. All 12 requested production Lighthouse runs scored 100 for Performance, Accessibility, Best Practices and SEO. These are laboratory measurements.

## 2. Production deployment status

| Item | Verified result |
| --- | --- |
| Local repository | `/home/tafano/Desktop/Progetti/giovannaniola.github.io` |
| Remote and branch | `https://github.com/patedde/giovannaniola.github.io.git`, `main` |
| Local HEAD and deployed SHA | `e965fd40e87a21417f156fcb6955793ca5f69c9d` |
| Latest public Pages deployment | Deployment `8512310163`, successful on 13 December 2026 at 12:17:07 UTC, environment URL `https://www.niolaterapia.com/` |
| Build and publish | `deploy.yml` runs on pushes to `main` or manual dispatch. The workflow uses Node 24, `npm ci`, `npm run build`, the `dist` Pages artifact and the `github-pages` environment. Astro builds static HTML with compression enabled. The site configuration and CNAME specify the HTTPS www site and www hostname respectively. |
| Local versions | Node 24.24.0, Astro 7.5.0, sitemap integration 3.7.8, Tailwind CSS 3.4.19, PostCSS 8.5.34, Autoprefixer 10.7.1 |
| Local and production consistency | 18 of 20 sitemap HTML responses were byte-identical to the build. The two privacy pages differed only in their generated last-updated date. Both empty blog indexes, root HTML, robots.txt, both sitemaps and the checked Astro assets matched byte for byte. |

[Public GitHub deployment status](https://api.github.com/repos/patedde/giovannaniola.github.io/deployments/8512310163/statuses) · [GitHub Actions run](https://github.com/patedde/giovannaniola.github.io/actions/runs/49108418612) · [Workflow](../.github/workflows/deploy.yml) · [Astro configuration](../astro.config.mjs)

## 3. Complete production URL audit

Every row returned HTTP 200 on the initial HTTPS GET. The canonical was the exact absolute URL linked in the first column. Each page had one title, description and H1. Titles and descriptions were unique across the sitemap. Language matched the path. Every page supplied Open Graph title, description, URL, type, image, locale and alternate locale. Social images were reachable. No page carried a robots meta restriction or an `X-Robots-Tag`. All 20 passed the internal link, fragment, image and CSS/JavaScript checks. The crawl checked 46 distinct same-origin destinations after removing fragments, including 24 asset URLs. The four schema labels below correspond to the types in section 6.

| Production URL | HTTP / hops | Lang | Title | Meta description | H1 | Alternate | Schema |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [/en/](https://www.niolaterapia.com/en/) | 200 / 0 | en | CBT Therapist in Sardinia & Online \| Giovanna Niola | BABCP-accredited CBT therapist in Sardinia. CBT and Schema Therapy in English and Italian for anxiety, ADHD and emotional difficulties. | Cognitive behavioural therapy in Sardinia and online | /it/ | Home |
| [/en/about/](https://www.niolaterapia.com/en/about/) | 200 / 0 | en | About Me - Giovanna Niola | Information about my background and therapeutic approach | About Me | /it/about/ | None |
| [/en/adhd/](https://www.niolaterapia.com/en/adhd/) | 200 / 0 | en | ADHD Therapy for Adults \| Giovanna Niola | Neurodiversity-informed therapy for adults with ADHD or autism, with support for overwhelm, emotional wellbeing and post-diagnostic adjustment. | Therapy for adults with ADHD and neurodivergence | /it/adhd/ | Service |
| [/en/anxiety/](https://www.niolaterapia.com/en/anxiety/) | 200 / 0 | en | CBT for Anxiety \| Giovanna Niola | CBT for persistent worry, panic attacks, social anxiety and phobias. In-person appointments in Nulvi, Sardinia, and online therapy in English or Italian. | Cognitive behavioural therapy for anxiety | /it/ansia/ | Service |
| [/en/cbt/](https://www.niolaterapia.com/en/cbt/) | 200 / 0 | en | What is CBT - Giovanna Niola | Introduction to Cognitive Behavioural Therapy | What is Cognitive Behavioural Therapy | /it/cbt/ | None |
| [/en/faq/](https://www.niolaterapia.com/en/faq/) | 200 / 0 | en | FAQ - Frequently Asked Questions | Answers to common questions about psychotherapy | Frequently Asked Questions about Therapy | /it/faq/ | None |
| [/en/online-therapy/](https://www.niolaterapia.com/en/online-therapy/) | 200 / 0 | en | Online Therapy in English \| Giovanna Niola | Individual 50-minute online psychotherapy appointments in English or Italian, including CBT and Schema Therapy. Based in Nulvi, Sardinia. | Online therapy in English and Italian for adults in Italy | /it/psicoterapia-online/ | Service |
| [/en/practice/](https://www.niolaterapia.com/en/practice/) | 200 / 0 | en | Psychotherapy Practice in Nulvi, Sardinia \| Giovanna Niola | Individual psychotherapy in English and Italian in Nulvi, Sardinia. CBT and Schema Therapy with a BABCP-accredited psychotherapist. | Psychotherapy practice in Nulvi, Sardinia | /it/studio/ | Practice |
| [/en/privacy/](https://www.niolaterapia.com/en/privacy/) | 200 / 0 | en | Privacy Policy - Giovanna Niola | Information on the processing of personal data | Privacy Policy | /it/privacy/ | None |
| [/en/schema-therapy/](https://www.niolaterapia.com/en/schema-therapy/) | 200 / 0 | en | Schema Therapy in English \| Giovanna Niola | Schema Therapy in English or Italian in Nulvi, Sardinia, and online. Explore longstanding self-criticism, low self-esteem and recurring relationship patterns. | Schema Therapy in Sardinia and online | /it/schema-therapy/ | Service |
| [/it/](https://www.niolaterapia.com/it/) | 200 / 0 | it | Psicoterapeuta a Nulvi (Sassari) e Online \| Giovanna Niola | Psicoterapeuta a Nulvi (Sassari) e online. CBT e Schema Therapy per ansia, ADHD, autostima e difficoltà emotive. Colloquio conoscitivo gratuito. | Psicoterapia cognitivo-comportamentale a Nulvi e online | /en/ | Home |
| [/it/about/](https://www.niolaterapia.com/it/about/) | 200 / 0 | it | Chi sono - Giovanna Niola | Informazioni sul mio percorso e approccio terapeutico | Chi sono | /en/about/ | None |
| [/it/adhd/](https://www.niolaterapia.com/it/adhd/) | 200 / 0 | it | Psicoterapia ADHD Adulti \| Giovanna Niola | Psicoterapia per adulti con ADHD o autismo, attenta alla neurodiversità. Supporto per la regolazione emotiva, l’organizzazione e il periodo dopo la diagnosi. | Psicoterapia per adulti con ADHD e neurodivergenza | /en/adhd/ | Service |
| [/it/ansia/](https://www.niolaterapia.com/it/ansia/) | 200 / 0 | it | Psicoterapia per l’Ansia \| Giovanna Niola | Psicoterapia cognitivo-comportamentale per preoccupazioni persistenti, attacchi di panico, ansia sociale e fobie. A Nulvi e online. | Psicoterapia per l'ansia a Nulvi e online | /en/anxiety/ | Service |
| [/it/cbt/](https://www.niolaterapia.com/it/cbt/) | 200 / 0 | it | Cos'è la CBT - Giovanna Niola | Introduzione alla terapia cognitivo-comportamentale | Cos'è la terapia cognitivo-comportamentale | /en/cbt/ | None |
| [/it/faq/](https://www.niolaterapia.com/it/faq/) | 200 / 0 | it | FAQ - Domande frequenti | Risposte alle domande più comuni sulla psicoterapia | Domande Frequenti sulla Terapia | /en/faq/ | None |
| [/it/privacy/](https://www.niolaterapia.com/it/privacy/) | 200 / 0 | it | Privacy Policy - Informativa Privacy | Informativa sul trattamento dei dati personali | Informativa Privacy | /en/privacy/ | None |
| [/it/psicoterapia-online/](https://www.niolaterapia.com/it/psicoterapia-online/) | 200 / 0 | it | Psicoterapia Online \| Giovanna Niola | Sedute individuali di psicoterapia online di 50 minuti, in italiano e in inglese. Terapia cognitivo-comportamentale e Schema Therapy. | Psicoterapia online in italiano e inglese | /en/online-therapy/ | Service |
| [/it/schema-therapy/](https://www.niolaterapia.com/it/schema-therapy/) | 200 / 0 | it | Schema Therapy a Nulvi e Online \| Giovanna Niola | Schema Therapy a Nulvi e online, in italiano e in inglese. Un percorso per esplorare autocritica, bassa autostima e difficoltà relazionali ricorrenti. | Schema Therapy a Nulvi e online | /en/schema-therapy/ | Service |
| [/it/studio/](https://www.niolaterapia.com/it/studio/) | 200 / 0 | it | Studio di Psicoterapia a Nulvi (Sassari) \| Giovanna Niola | Studio di psicoterapia a Nulvi, in provincia di Sassari. Sedute individuali di CBT e Schema Therapy, in italiano e inglese. | Studio di psicoterapia a Nulvi | /en/practice/ | Practice |

## 4. Sitemap and robots verification

| Resource | HTTP | Content type | Result |
| --- | --- | --- | --- |
| [robots.txt](https://www.niolaterapia.com/robots.txt) | 200 | `text/plain; charset=utf-8` | `User-agent: *`, `Allow: /`, absolute sitemap index link |
| [sitemap-index.xml](https://www.niolaterapia.com/sitemap-index.xml) | 200 | `application/xml` | Parsed as XML and points to one HTTPS www child sitemap |
| [sitemap-0.xml](https://www.niolaterapia.com/sitemap-0.xml) | 200 | `application/xml` | Parsed as XML and lists 20 unique canonical URLs with alternate links |

Every listed URL was publicly accessible, crawlable and technically indexable at audit time. The live inventory matched the local build’s 20 indexable routes. No duplicates, missing intended pages, redirecting entries or noindexed entries were found. Drafts, empty blog indexes, the root forwarding page and the 404 page were excluded. The owner reported Search Console submission. Google’s indexing decisions and selected canonicals require Search Console verification.

## 5. Canonical and hreflang verification

- All ten Italian/English pairs agreed across HTML and XML. Each member declared reciprocal `it` and `en` links, including its self-reference. Each `x-default` pointed to the corresponding Italian page. Targets returned direct 200s and used self-canonicals.
- On `/it/adhd/`, HTTP www, HTTP non-www and HTTPS non-www each returned a single 301 to the same path on HTTPS www, followed by 200. The HTTPS www variant without the trailing slash also returned one 301. These probes preserved the page path.
- **Low priority.** The HTTPS www root returns HTTP 200 with a canonical to `/it/`, immediate meta refresh, JavaScript forwarding and a fallback link. An HTTP permanent redirect would return the move directly to clients if hosting supports it.

## 6. Structured data verification

| Label | Live pages | Parsed JSON-LD |
| --- | ---: | --- |
| Home | 2 | WebSite, Person, LocalBusiness, Service |
| Practice | 2 | Home graph plus localized BreadcrumbList |
| Service | 8 | Service and localized BreadcrumbList |
| None | 8 | About, CBT explainer, FAQ and privacy in each language |

The graphs use HTTPS www identifiers. Homepage and practice graphs share the same Person, WebSite and practice IDs. Service provider references target the shared practice entity. The business address, email and telephone match visible practice details. The Person graph uses localized psychotherapist titles and declares BABCP accreditation. Both online Service entries describe Italy coverage and Italian and English availability. Breadcrumbs point to the matching localized home and current canonical. This was a structural and content check of served JSON-LD. Google rich-result eligibility and professional-directory records were outside this check.

## 7. Performance measurements

Lighthouse 13.8.0, headless Chrome 160, default simulated mobile settings and the Lighthouse desktop preset. One navigation run per route and profile. Scores are out of 100. Transfer size is Lighthouse total network byte weight divided by 1,024. Values are rounded for display.

| Page | Profile | Performance | Accessibility | Best practices | SEO | LCP (s) | CLS | TBT (ms) | Transfer (KiB) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/it/` | mobile | 100 | 100 | 100 | 100 | 1.06 | 0.000 | 0 | 150.3 |
| `/it/` | desktop | 100 | 100 | 100 | 100 | 0.31 | 0.008 | 0 | 125.4 |
| `/en/` | mobile | 100 | 100 | 100 | 100 | 1.19 | 0.000 | 0 | 150.0 |
| `/en/` | desktop | 100 | 100 | 100 | 100 | 0.28 | 0.004 | 0 | 125.1 |
| `/it/adhd/` | mobile | 100 | 100 | 100 | 100 | 0.92 | 0.000 | 0 | 95.7 |
| `/it/adhd/` | desktop | 100 | 100 | 100 | 100 | 0.24 | 0.000 | 0 | 95.7 |
| `/it/schema-therapy/` | mobile | 100 | 100 | 100 | 100 | 0.91 | 0.000 | 0 | 95.5 |
| `/it/schema-therapy/` | desktop | 100 | 100 | 100 | 100 | 0.25 | 0.000 | 0 | 95.5 |
| `/it/studio/` | mobile | 100 | 100 | 100 | 100 | 0.90 | 0.031 | 0 | 111.8 |
| `/it/studio/` | desktop | 100 | 100 | 100 | 100 | 0.30 | 0.003 | 0 | 101.6 |
| `/en/online-therapy/` | mobile | 100 | 100 | 100 | 100 | 0.91 | 0.000 | 0 | 95.5 |
| `/en/online-therapy/` | desktop | 100 | 100 | 100 | 100 | 0.26 | 0.000 | 0 | 95.5 |
| `/en/practice/` | mobile | 100 | 100 | 100 | 100 | 0.91 | 0.000 | 0 | 111.7 |

Mobile homepage transfer was about 150 KiB and desktop about 125 KiB. No published article was available to measure. Production real-user field data was unavailable for this audit.

The extra English practice run provides a same-route comparison. Step 6 reported local mobile performance 100, LCP 1.4 s, CLS 0.027 and TBT 0 ms. The Step 7 report also quotes a Step 6 baseline of 99 and 1.6 s, and records Step 7 practice at 99, 1.6 s, CLS 0 and TBT 0 ms, with 100 in the other categories. The production sample is in the table. These runs differ in hosting or test environment and give a descriptive comparison. The previous reports do not provide comparable full-page transfer totals. [Step 6 report](../STEP-6-REPORT.md) · [Step 7 report](STEP-7-REPORT.md)

## 8. Accessibility and usability

- Chromium covered 54 page/viewport combinations. The six Lighthouse routes and two empty blog indexes were checked at 320, 375, 390, 768 and 1440 px. The other sitemap pages were checked at 1440 px. No horizontal overflow was detected, including with Services expanded. No tested page had an unloaded image.
- Mobile navigation opened from the keyboard below the desktop breakpoint and closed with Escape. Services opened with Space and closed with Escape. The skip link was first in the tab sequence with a visible solid outline and moved focus to main content in both languages. Dismissing the cookie notice by keyboard moved focus to main content.
- The visible language switch on all 20 listed pages pointed to the expected counterpart. Both empty indexes have an ordinary language-switch link to the other empty index. Reduced-motion emulation yielded automatic scrolling.
- Heading levels followed a single H1 without downward level skips inside main content across the sitemap pages. All HTML images had an alt attribute. Decorative illustrations use hidden or empty alternatives where appropriate. Sixteen axe WCAG A/AA scans across the eight representative routes at 390 and 1440 px reported zero violations, including the automated contrast checks. Full screen-reader testing and manual contrast measurements across all interaction states were unavailable.
- Free-call and contact links resolved to the appropriate localized `#contact` target. Activation was checked in both languages on the homepages. Both homepage forms passed label and native validation checks.

## 9. Contact and privacy findings

- Both homepage forms specify HTTPS POST to `https://formspree.io/f/mrbwpqka`. Name, valid email and privacy acknowledgement are required. Telephone, preferred format and message are optional. Both versions have linked privacy notices, a warning to avoid diagnoses and sensitive health information, and a live status region.
- The browser blocked an empty form, focused the name field and flagged an invalid email. Intercepted 500 and 200 responses showed the correct localized error and success text. Success reset the form. The POSTs stayed in the browser test harness. **High priority, manual owner check.** Confirm inbox delivery, spam handling and recipient configuration through an owner-approved test.
- The primary public links use `mailto:info@niolaterapia.com` and `tel:+393518635200`. Both privacy pages also publish the same secondary Gmail link. The free 15-minute introductory call leads to the corresponding homepage form and is described as an introductory conversation.
- Cold browser loads across the tested pages made no third-party requests, set no cookies and used self-hosted Inter and Lora. No active analytics or scheduling embed was observed. Google Maps directions and the site credit are outbound links. Formspree is configured for contact submissions and disclosed in both notices.
- **Medium priority.** The cookie banner says the site uses technical cookies. The tested browsing and dismissal flows set no cookie and saved only `cookieConsent=true` in local storage. The privacy notices already describe that storage. Confirm whether any technical cookie is expected and align the banner with verified behaviour.
- **Low priority.** Both privacy pages generate their “last updated” date at build time. The production date was 13 December and the identical policy rebuilt locally displayed 14 December. Use the actual revision date if the date is intended to identify policy changes.

## 10. Professional information consistency

| Item | Published evidence and review |
| --- | --- |
| Name, title and registration | All 20 pages identify Giovanna Niola and contain `A/4497`, with no `1/SPS` in the served text. The localized CBT psychotherapist title is consistent with the shorter psychotherapist title in structured data. |
| BABCP and training | About pages and relevant service copy describe BABCP accreditation and additional Schema Therapy training. No conflicting credential wording was found. Independent verification of registration, accreditation and training was outside this audit. |
| NHS experience | The site describes previous UK NHS clinical work. About pages cite over seven years of clinical experience across settings. Anxiety pages cite over ten years in mental health. **Low priority, owner review.** Confirm the intended scope of both experience totals and make that distinction explicit if needed. |
| Location and contact | Both practice pages and LocalBusiness graphs identify Via Umberto Primo 24, 07032 Nulvi, Sassari, Italy. Both languages agree on email and phone. The precise map pin and public business listing remain owner checks. |
| Session duration and fees | Both FAQs publish €70 for an individual 50-minute session. The practice and online pages also describe 50-minute appointments. The free 15-minute introductory call is distinct from a paid session. No conflicting published fee was identified. |
| Languages and online eligibility | Therapy is offered in Italian and English. Both online service pages describe access within Italy and ask people outside Italy to enquire, with availability subject to location and applicable professional requirements. The structured data describes Italy coverage. |

## 11. Blog publishing verification

Both language indexes returned 200, displayed localized empty states, emitted `noindex` and self-canonicals, and were absent from both sitemap and ordinary header/footer blog navigation. No blog link appeared in the standard desktop, mobile or footer navigation. The empty indexes retain their language switch and omit hreflang. The local source defines three bilingual translation pairs, each with a matching key and explicit draft status. The six draft routes returned HTTP 404 in production and had no local static HTML output. No article was published during the audit.

Live article cards, article schema, reciprocal article hreflang and article sitemap inclusion could only be checked after publication. The Step 7 report documents local build scenarios for one published language, one bilingual pair and all six articles. Committed draft Markdown remains accessible through the public repository and its history.

## 12. Dependency security findings

| Command | Result |
| --- | --- |
| `npm ci` | Passed |
| `npm run build` | Passed, including sitemap generation |
| `npm audit` | Four moderate findings, zero high or critical |
| `git diff --check` | Passed |
| `git status --short` | See section 16 |

**Medium priority.** The same affected packages and advisory IDs appear in the Step 6 and 7 reports. Astro 7.5.0 depends on SVGO 4.1.0, which uses css-select 6.0.0 and css-what 7.0.0. Three advisories in css-what propagate through that chain and npm reports four affected packages. No new advisory was found relative to the available baseline. Audit output proposes a breaking change to Astro 5.15.9 for forced remediation. The site is served as static output and the audit did not establish production runtime exposure. [CSS selector handling](https://github.com/advisories/GHSA-4x64-245j-54h4) · [Parser recursion](https://github.com/advisories/GHSA-2xp8-p559-r942) · [Serializer recursion](https://github.com/advisories/GHSA-9j36-46c5-8qff)

## 13. Comparison with the original audit

The original audit document and raw measurements were unavailable in the checkout and tracked Git history. The comparison uses the pre-upgrade repository snapshot at `2117202` and the available Step 6 and Step 7 reports.

| Area | Available baseline | Production at Step 8.2 |
| --- | --- | --- |
| Search and information architecture | Pre-upgrade snapshot had ten localized content routes and no generated sitemap in the configuration. Step 6 records 18 routes before the two practice pages. | 20 indexable localized routes, reciprocal alternate markup and sitemap coverage. |
| Fonts and tracking | Pre-upgrade layout requested Google Fonts from external origins. | No third-party requests on tested loads. Inter and Lora are self-hosted. |
| Accessibility and performance | Step 7 records zero violations in 12 local axe checks and representative local Lighthouse results. | 16 live axe scans with zero violations and 12 requested Lighthouse runs at 100 in all categories. |
| Publishing | Step 7.1 verified 20 indexable routes when all six articles are drafts. | Live sitemap matches that baseline. Both empty indexes are noindexed and the six draft routes return 404. |
| Dependencies | Four moderate findings recorded in Steps 6 and 7. | Same four affected packages and same three advisory IDs. |

## 14. Outstanding manual checks

- Confirm actual form delivery, recipient routing and spam handling from an owner-approved test.
- Review live Google indexing and Google-selected canonicals in Search Console. Review field performance data when sufficient.
- Confirm professional directory records, precise business map pin and scope of both experience totals.
- Review the cookie banner wording and the intended policy revision date.
- Complete manual assistive-technology testing. When an article is published following approval, verify its live rendering, navigation, translations, metadata and sitemap membership.

## 15. Prioritized recommendations

| Priority | Finding or action |
| --- | --- |
| Critical | None identified within scope. |
| High priority | Verify contact form delivery and spam handling with the owner. |
| Medium priority | Align the cookie notice with verified storage behaviour. Review an Astro-compatible resolution for the existing transitive advisories in a separate dependency change. |
| Low priority | Use a policy revision date, confirm the scope of experience totals and assess support for an HTTP permanent redirect from the root. |
| Informational | Review actual search indexing and field performance separately. Complete publication-state and assistive-technology checks as described above. |

## 16. Final Git status

The two implementation reports were untracked before the audit. The final audit report is the only new repository file. There are no tracked edits. Temporary audit tooling and raw runs were kept under `/tmp/niola-final`. No dependency changes, commits, pushes or deployments were made.

```text
?? STEP-6-REPORT.md
?? docs/FINAL-PRODUCTION-AUDIT.md
?? docs/STEP-7-REPORT.md
```
