# Git workflow

[Project overview](../README.md) · [Development stages](development-stages.md) · [Review checklist](testing.md#manual-review-checklist)

## Branches and public history

[`main`](https://github.com/idocarmi1/lifealong-frontend/tree/main) holds reviewed changes. [`work`](https://github.com/idocarmi1/lifealong-frontend/tree/work) is the development branch. Compare the [history of work](https://github.com/idocarmi1/lifealong-frontend/commits/work/) with the [history of main](https://github.com/idocarmi1/lifealong-frontend/commits/main/) to distinguish the changes under review from merged changes.

The [public baseline](https://github.com/idocarmi1/lifealong-frontend/commit/5392b1a07fde620b337566239bd22da2099cb59a) was published from a verified, sanitized export. It preserves the order, author dates and subjects of 12 development changesets and an initial README commit. A GitHub no-reply identity replaces personal email addresses. Earlier private materials and merge history are outside this edition.

At the start of 6A, `main` was the only published branch. Local development began from that baseline. The following [public pull requests](https://github.com/idocarmi1/lifealong-frontend/pulls?q=is%3Apr) record the subsequent reviews.

| Review | Scope | Outcome at the 6K.1 review |
| --- | --- | --- |
| [#1](https://github.com/idocarmi1/lifealong-frontend/pull/1) | Professional documentation, engineering guides and screen previews | Merged into `main` in [`1f963c5`](https://github.com/idocarmi1/lifealong-frontend/commit/1f963c57d868720c77a12daa0971a3dbc3503d0f). |
| [#2](https://github.com/idocarmi1/lifealong-frontend/pull/2) | Planned architecture diagram and the initial CSS compliance changes | Merged into `main` in [`4c9c301`](https://github.com/idocarmi1/lifealong-frontend/commit/4c9c301f918ec05854a3d817ece4f5adae142b9c). |
| [#3](https://github.com/idocarmi1/lifealong-frontend/pull/3) | Responsive desktop implementation [`5ac8bc3`](https://github.com/idocarmi1/lifealong-frontend/commit/5ac8bc36c33d0cc858049545efeca4a1b88b610b) and token refactor [`6ddacac`](https://github.com/idocarmi1/lifealong-frontend/commit/6ddacaca229804077b21d40546861957352b214a) | Open from `work` to `main` at review time. [Compare the files](https://github.com/idocarmi1/lifealong-frontend/pull/3/files). |

## Review workflow

These steps describe the project's manual process. The repository does not rely on branch protection, required checks or automatic approval to enforce it.

```mermaid
flowchart TB
    Work["Develop on work"] --> Validate["Check scope, lint, build and behavior locally"]
    Validate --> Review["Review the diff and evidence"]
    Review -->|Changes needed| Work
    Review -->|Approved| Commit["Commit the reviewed files"]
    Commit -->|Verify remote tip| Publish["Push to work"]
    Publish --> PR["Open or update the pull request to main"]
    PR --> Final["Review the full comparison"]
    Final -->|Changes needed| Work
    Final -->|Merge approved| Main["Merge into main and verify"]
```

## Review and publication

1. **Confirm the target.** Check the remote URL, branch, working tree and staging area. Fetch and compare branch tips. If `work` exists, inspect both sides of its divergence from `origin/main` before changing anything.
2. **Keep changes reviewable.** Group files by purpose. Keep a screenshot set with its preview links. Explain the reason for a change and record limitations. Avoid mixing a UI change with documentation maintenance.
3. **Validate locally.** Run `npm run lint`, `npm run build` and `git diff --check`. Inspect untracked files separately. For UI changes, exercise the affected routes with keyboard input, RTL layout and large text. For documentation, verify links, images and diagrams.
4. **Review before saving.** Compare the change list to the approved scope and inspect it for sensitive data. After approval, stage named paths only. Check `git diff --cached --name-status` and `git diff --cached --check` before each logical commit.
5. **Publish for review.** With permission, push `work` normally and verify its remote tip. Check for an existing request first. A push to its source branch updates the comparison. Open a new request only with authorization and describe the scope, checks, screenshots and known gaps. Resolve review findings on `work` and repeat validation.
6. **Merge only after approval.** Review the final comparison and confirm the target. After an approved merge, fetch and verify the published branch and README. Publishing repository content does not deploy the application.

The [DevSecOps roadmap](devsecops-roadmap.md) describes how automation could support these decisions.
