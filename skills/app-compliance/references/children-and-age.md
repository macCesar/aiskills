# Children and age

## Applicability and official sources

Sources consulted 2026-10-22; reopen at use time:

- [Current COPPA Rule, 16 CFR Part 312](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312), especially §§312.2–312.5, 312.8 and 312.10: assess child-directed or mixed-audience services, actual knowledge, personal information, consent, security and retention. Do not treat a general-audience service as child-directed merely because children could visit it.
- [FTC COPPA FAQs](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions), especially general-audience/teen services and third-party collection. The page warns that the rule was amended in 2025; use the current rule over outdated FAQ wording. Check current compliance dates and enforcement statements rather than reusing historical deadlines.
- [ICO Children's code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/): assess the UK's separate likely-to-be-accessed-by-children scope. US age thresholds are not universal; consult the relevant local law for other markets.

First establish the intended and actual audience, markets, features, data collected and any knowledge of underage users. No registration does not mean no personal-data collection. Do not prescribe birth-date collection, identity documents or an account ban before evaluating necessity, proportionality and the applicable rule. Age assurance itself can introduce additional data processing.

## Inspection and corrections

- Trace the first launch/page load through analytics, advertising, crash reporting, replay, push, location, cookies, identifiers, IP/access logs, uploads and backend events. Inspect vendor settings and transitive SDKs before any age/consent UI appears.
- Examine neutral age screening if appropriate, parental notice and verifiable consent where required, server enforcement, parent access/deletion, retention schedules and processor deletion. A checkbox saying “I am 13” is not evidence of parental consent.
- Prefer existing privacy-preserving modes, minimal age bands and delayed nonessential collection where these satisfy the verified requirements. Preserve public/general-audience access unless a supported restriction is needed. Do not silently repurpose a user's profile birthday as permission for unrelated processing.

## US COPPA decision points

Rechecked against [16 CFR Part 312](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312) on 2026-12-14. Apply these checks only after establishing coverage. Record exceptions and the specific purpose for each recipient.

- Under § 312.2 include government-issued identifiers and biometric identifiers used for recognition in the data inventory. Check what a vendor derives from voice or image uploads.
- Under § 312.5(a)(2), when third-party disclosure is not integral to the service and consent is required, separate the parental choice for disclosure from permission for collection and use. Obtain separate verifiable consent before that disclosure. Document any claimed integral use and test the applicable exceptions under § 312.5(c). Review targeted advertising specifically using the [FTC amendment guidance](https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-changes-childrens-privacy-rule-limiting-companies-ability-monetize-kids-data).
- Verify the written security program, assigned responsibility, risk assessments and provider assurances under § 312.8. For § 312.10, compare the written retention policy in the public notice with actual collection purposes, retention needs, deletion deadlines and automated deletion. Flag indefinite retention.

## Technical verification

For a covered service with optional ad disclosures, simulate a parent allowing core collection and refusing disclosure. Confirm the core feature still works and check actual requests, queued events and vendor exports for blocked disclosures. Repeat after revocation and on relaunch. Record unavailable downstream evidence explicitly.

Use fresh storage/install and synthetic identities. Capture outbound requests and storage before interaction, after an applicable age/consent decision, after refusal and after deletion. Exercise direct API calls, deep links and background startup, not only the onboarding view. Confirm restricted identifiers never reach vendors prematurely; test consent/access/deletion paths and document any unavailable vendor evidence. For a general-audience site without accounts, report the audience/data-flow evidence and remaining unknowns before proposing any age gate.
