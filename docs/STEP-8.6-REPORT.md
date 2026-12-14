# Step 8.6 · Final production audit refinements

**14 December 2026 · Ready for owner review**

This refinement addresses the cookie notice and revision date findings in the [final production audit](FINAL-PRODUCTION-AUDIT.md). The professional experience copy remains pending owner approval.

## Cookie and storage findings

The existing banner used local storage only to remember its own dismissal. The separate Calendly consent script also contained local storage code, but no page imported it or provided the required embed marker. Both scripts were removed along with the banner.

| Behaviour | Source and local build findings |
| --- | --- |
| Cookies | No site code sets cookies. Chromium received no `Set-Cookie` headers and held no cookies during the local checks. |
| Browser storage | No active local or session storage usage remains. Both were empty in fresh Chromium contexts, as were IndexedDB and Cache Storage. A legacy dismissal key can remain in returning visitors’ browsers until cleared. The revised site does not read or write it. |
| Analytics and tracking | No analytics or tracking scripts were found in source or observed during page loads. |
| Third-party embeds and requests | No third-party embeds or automatic third-party requests were observed. Inter and Lora are self-hosted. Directions and the site credit are outbound links. Formspree receives data only when a visitor submits the contact form. |

The browser tests checked the local build and blocked external traffic. The previous production audit found no cookies or automatic third-party requests on its sampled loads. Production behaviour after deployment, including hosting response headers and external providers’ practices, remains for owner review.

## Privacy policy changes

Both policies now describe site-managed cookies and storage, analytics, tracking scripts and embeds. They distinguish outbound links from contact form processing by Formspree. The contact form still requires the privacy acknowledgement and retains its privacy link, sensitive-health-information warning and validation.

Both languages use **14 December 2026**, the date of this revision. To update the policy, edit both language versions and set `privacyRevisionDate` in [privacy-policy.mjs](../src/lib/privacy-policy.mjs) to the actual revision date in `YYYY-MM-DD` format. A routine build or redeploy leaves the displayed date fixed.

## Professional experience wording for approval

| Where | Existing wording and scope |
| --- | --- |
| Italian and English homepages | “Oltre dieci anni di esperienza nell'ambito della salute mentale” and “over ten years of experience in mental health.” Both refer to the broader field. |
| Italian and English anxiety pages | “Oltre dieci anni di esperienza nella salute mentale” and “over ten years of experience in mental health.” Both also mention previous clinical work in the NHS. |
| Italian and English About pages | “Oltre sette anni di esperienza clinica” and “over seven years of clinical experience,” with NHS, hospital and private settings cited. |
| Homepages, About and online therapy pages | “Molti anni” and “many years” describe time living and working in the UK. The copy separately mentions NHS clinical work. |
| Experience as a qualified psychotherapist | The site gives the professional title and references qualifications. No distinct post-qualification duration was found in the current copy. |

**Proposed bilingual wording without duration claims**

| Use | English | Italiano |
| --- | --- | --- |
| Home and anxiety | I’m Giovanna Niola, a cognitive behavioural psychotherapist with a background in mental health and previous clinical experience in the NHS. | Sono Giovanna Niola, psicoterapeuta cognitivo-comportamentale con esperienza nel settore della salute mentale e una precedente esperienza clinica nel servizio sanitario britannico (NHS). |
| About | I gained clinical experience in the UK, including work in the NHS, in hospital settings and in the private sector. | Ho maturato esperienza clinica nel Regno Unito, nel servizio sanitario britannico (NHS), in contesti ospedalieri e nel settore privato. |
| UK background on home, About and online therapy pages | I lived and worked in the UK, where I gained clinical experience in the NHS. | Ho vissuto e lavorato nel Regno Unito, dove ho maturato esperienza clinica nel servizio sanitario britannico (NHS). |

These are replacement sentences for the experience claims. They can sit alongside the existing BABCP, Schema Therapy and practice details. If the owner retains the published totals, use separate statements for the confirmed duration in mental health and the confirmed duration of clinical work. State a duration as a qualified psychotherapist only if the owner provides its start point and scope.

## Files changed

| File | Change |
| --- | --- |
| `src/components/CookieConsent.astro` | Removed the banner, dismissal storage and associated script. |
| `src/components/ConsentBanner.ts` | Removed the unused Calendly consent script and storage logic. |
| `src/layouts/BaseLayout.astro` | Removed the banner import and render. |
| `src/pages/en/privacy.astro`, `src/pages/it/privacy.astro` | Updated the browser storage and third-party wording and rendered the shared revision date. |
| `src/lib/privacy-policy.mjs` | Added the shared revision date and update comment. |
| `docs/STEP-8.6-REPORT.md` | Recorded changes and verification for owner review. |

## Verification

- `npm run build` passed. The sitemap contains the same 20 unique canonical URLs as the production audit. Both empty blog indexes remain `noindex` and excluded. All six draft routes returned 404 locally.
- Chromium passed 44 checks across the 20 sitemap pages and two empty blog indexes at 390 and 1440 px. Mobile navigation opened and closed by keyboard. The desktop and mobile Services disclosures exposed their four links, accepted keyboard focus and closed with Escape. The skip link had visible focus and moved focus to main content. Footer and form privacy links led to the correct language policy.
- Both homepage forms retained the Formspree endpoint, health information warning and required privacy acknowledgement. Empty forms failed native validation and focused the name field. Malformed email was rejected. No form request was sent.
- `npm audit` exited 1 with the same four moderate findings in the Astro → SVGO → css-select → css-what chain. There were no high or critical findings. `git diff --check` passed.
- Root redirect, sitemap configuration, canonical and hreflang implementation, service content and templates, blog publishing, dependency versions, deployment workflow and the contact form source were preserved.

## Outstanding owner decisions

- Approve the experience wording or confirm the scope and duration of each category if keeping the existing numbers.
- Confirm the revision date and privacy wording before publication. Review production hosting headers after deployment and verify Formspree delivery through an owner-approved test.

## Final Git status

```text
 D src/components/ConsentBanner.ts
 D src/components/CookieConsent.astro
 M src/layouts/BaseLayout.astro
 M src/pages/en/privacy.astro
 M src/pages/it/privacy.astro
?? STEP-6-REPORT.md
?? docs/FINAL-PRODUCTION-AUDIT.md
?? docs/STEP-7-REPORT.md
?? docs/STEP-8.6-REPORT.md
?? src/lib/privacy-policy.mjs
```

The Step 6, Step 7 and final production audit reports were already untracked. No commit, push or deployment was made.
