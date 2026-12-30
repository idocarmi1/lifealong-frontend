# Release review | 30 December 2026

**Scope.** Development build, fictional exercises only. No public deployment or real patient pilot has been approved. This is an engineering review. It does not certify compliance, constitute a penetration test or substitute for legal advice. Course Step 20 is documented [separately](part7.md).

## Confirmed controls

- The hosted project has email confirmation on, anonymous sign-in off and refresh-token reuse detection on. The six application tables show RLS enabled. Anonymous reads were denied on all six. Isolated database checks exercise ownership, linked records and permitted changes. Confirm the same controls in every future environment.
- The guest demo keeps choices in memory. The private forms warn about fictional use. The registration notice identifies the operator, the contact channel, the purposes and the Singapore database region. Software cannot guarantee that people will only type fictional entries.
- The build embeds a restrictive browser policy with only the configured project and local origin for connections. Scripts, styles and fonts are local. The preview server adds a framing restriction, no-referrer, no-store, MIME enforcement and disabled camera and location. The first-party app can request microphone access on explicit start. Audio playback uses local blob URLs. The HTML indexing request does not restrict access. Do not assume Vite preview headers carry over to a hosting company.
- The sample environment file contains no values. The source archive excludes local settings and builds. It is not a backup of any hosted data.

## Before opening accounts to the public

1. **Restrict access during evaluation.** Signup is currently enabled. Email ownership is different from pilot authorization. Use a separate test project or invitation-only access, with a documented rollback. Exercise the allowed and denied paths with fictional accounts. Verify administration MFA for Supabase, source control, mail and deployment. Record recovery steps. No change of service plan has been authorized.
2. **Shared devices.** A persistent session can outlive a browser restart. The dashboard shows no inactivity timeout or absolute session limit. The one-hour access token can be refreshed. Define session policy including a warning before expiry, reauthentication and device loss. Verify server enforcement across tabs. A browser timer alone cannot revoke access.
3. **Signup protection.** CAPTCHA and leaked-password screening are off. Select accessible abuse controls and verify server policy, provider limits, recovery and delivery in a separate environment. Verify exact production callback URLs. The project currently points to localhost with no additional redirects. Never put health details into email, support tickets, analytics or URL parameters.
4. **Deployment.** Before release, configure HTTPS, SPA fallback routes, server response headers equivalent to the preview policy and cache handling on the actual host. Check the delivered headers on direct navigation and refresh. Review the microphone policy and confirm consent handling on the target host.
5. **Access and inclusion.** Validate the Hebrew contact address end to end with a neutral message. Test reading order, error announcements, zoom, keyboard-only use, voice control and assistive technology in sign-up, reports and corrections. Review accessibility obligations and the statement against actual results.

## Before collecting real health data

- **Data register and location.** Document data fields, purposes, legal basis, required notices, user choices, retention and deletion, recipients, support access and every processor. Review the Singapore transfer, any further transfers and applicable vendor agreements. Verify actual backup and log locations separately. Assess database classification, required filings and designated roles with Israeli counsel. A cloud region or a consent box alone cannot decide these questions.
- **Rights and deletion.** Record a request, verify identity through an appropriate channel, limit access, document the response and close it. Do not ask for diagnoses or documents by ordinary email. Establish actual retention periods, including accounts, logs and backups. Test with synthetic records and confirm what is restored after recovery.
- **Operations.** Assign an incident contact and a backup contact. Keep minimal operational evidence without sensitive payloads. Define containment, access revocation, evidence preservation, escalation, legally required notifications and follow-up. Exercise backup restoration in isolation with fictional data and record the result. No restore exercise or production log audit was performed here.
- **Medical boundary.** Keep the service limited to personal records. Review the intended use before adding recommendations, medical alerts or interpretation. Use only synthetic clips for the [audio exercise](part8.md). Real recordings, documents, sharing and patient data remain outside the exercise.

## Sources for follow-up

- [Privacy Protection Authority, data controller duties](https://www.gov.il/BlobFolder/generalpage/manager_duties/he/InfoDuties_new.pdf)
- [Transfers outside Israel](https://www.gov.il/he/pages/information_transfer)
- [Review of outsourced processing](https://www.gov.il/BlobFolder/reports/guide_section_15/he/guide-section%2015.pdf)
- [Accessibility statement guidance](https://www.gov.il/he/pages/declaration_website_accessibility?chapterIndex=2)
- [Supabase session controls](https://supabase.com/docs/guides/auth/sessions)
- [Supabase production checklist](https://supabase.com/docs/guides/security/production-checklist)
- [OWASP browser headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
