# DevSecOps roadmap

[Project overview](../README.md) · [Review workflow](git-workflow.md) · [Testing](testing.md)

A fixture, a screenshot, an old commit or a build artifact can disclose private information. LifeAlong reviews behavior and publication scope together. Every demonstration uses fictional records, including errors and retries.

## Current practices

| Practice | How it works today | Limit |
| --- | --- | --- |
| Git and logical commits | The [public history](development-stages.md) separates infrastructure, shared controls, pages and integration. Reviewers can inspect each change. | History alone does not enforce approvals. |
| Branches and pull requests | Develop on `work` and review changes against `main` through [public pull requests](git-workflow.md#branches-and-public-history). | Review and merge decisions are manual. |
| Dependency management | [package-lock.json](../package-lock.json) records the dependency tree. `npm ci` restores it for clean checks. | A reproducible dependency can still contain a vulnerability. |
| Lint and production build | Developers run [ESLint](../eslint.config.js) with zero warnings allowed and build with Vite. Reviewers inspect `dist/` for unexpected content. | A successful build cannot establish correct behavior or security. |
| Manual checks and code review | Review the diff and untracked files, then check the relevant keyboard, form, navigation and layout scenarios in [the test guide](testing.md). | These checks depend on reviewer execution. |
| Browser and visual regression checks | Compare the production build with approved images using the same viewport, text scale, fonts and example data. [The 6K.1 report](testing.md#stage-6k1-results) describes layout, pixel and interaction checks. | The comparison scripts were external to the repository. Coverage was limited to Chromium. |
| File integrity | Compare SHA-256 values for reviewed source, local fonts and artwork with a known baseline. Recheck the exact staged paths. | A matching digest confirms byte equality. The baseline still requires review. |
| Privacy-conscious publication | Only fictional [fixtures](../src/data/demo.js) and reviewed assets belong in the public edition. The baseline export excluded private plans, submission files and personal commit email addresses. | New changes require fresh inspection, including image content and history. |
| Local resources and storage | [Heebo](../src/assets/fonts/heebo/) loads locally. Report fields stay in the browser. The text-size control stores one preference. | Local fonts avoid third-party font requests. This does not establish application-wide privacy compliance. |

[Ignore rules](../.gitignore) reduce accidental additions. They cannot detect secrets in tracked files, images or earlier commits.

## Planned improvements

The following proposals require separate approval. This roadmap records future work. No automation, branch policies, environments or deployments are configured by this document.

| Sequence | Proposed controls | What to verify before relying on them |
| --- | --- | --- |
| 1. Continuous integration | Use GitHub Actions on pull requests with minimal token permissions. Run `npm ci`, automated lint and a production build. | A failed check is visible and the output contains only intended runtime assets. |
| 2. Automated frontend tests | Exercise routes, query selection, inline errors, failure and retry, RTL layout and text scaling with fictional fixtures. | A regression produces a reproducible failure without collecting sensitive screenshots or form contents. |
| 3. Security scanning | Add dependency vulnerability scanning, secret scanning and static application security testing (SAST), subject to repository capabilities. | Define who reviews findings, how to handle false positives and when a finding blocks a change. Revoke exposed credentials promptly. |
| 4. Review controls | Evaluate branch protection, required checks and required pull request reviews for `main`. | Confirm that an eligible reviewer is available before requiring independent approval in a single-developer project. |
| 5. Preview and release | Isolate preview environments and use fictional data. Evaluate continuous deployment (CD) only after release criteria and recovery steps are agreed. | Match a release to a reviewed revision and a verified artifact. Keep deployment credentials out of untrusted builds. |
| 6. Operations | Plan monitoring and observability around application errors and availability. Rehearse rollback to a known-good artifact. | Exclude form values, sensitive URLs and identifiers from telemetry. Recheck navigation and forms after rollback. |

### Proposed CI/CD pipeline

**Planned only.** This diagram shows a possible future process. Failed validation or unresolved review findings stop promotion.

```mermaid
flowchart TB
    PR["Pull request"] --> CI["GitHub Actions · clean install"]
    CI --> Check["Lint, build and browser tests"]
    CI --> Scan["Dependency, secret and SAST scans"]
    Check --> Gate{"Checks accepted?"}
    Scan --> Gate
    Gate -->|No| Stop(["Resolve findings before release"])
    Gate -->|Yes| Preview["Isolated preview with fictional data"]
    Preview --> Review["Review and approved merge to main"]
    Review --> CD["CD · release verified artifact"]
    CD --> Observe{"Health checks and monitoring pass?"}
    Observe -->|Yes| Live(["Continue monitoring"])
    Observe -->|No| Rollback["Restore known-good artifact and verify"]
```

### Before handling sensitive information

Any future change involving personal records needs a separate decision on data minimization, access boundaries, retention, deletion and incident response. Define who may access each record, test denial of unauthorized access and review logs and test assets for disclosure. The current demonstration supports no real patient records and makes no regulatory compliance claim.
