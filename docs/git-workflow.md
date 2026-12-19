# Git workflow

[Project overview](../README.md) · [Development stages](development-stages.md) · [Review checklist](testing.md#manual-review-checklist)

## What the public history represents

The original development process used a `work` branch and two merged pull requests. The public course edition began with a sanitized export. It carries 12 development changesets and a thirteenth commit for the original README. The export preserves author dates, subjects and development order. It uses a GitHub no-reply address and omits private materials and merge history.

Those two reviews belong to the original development process. They are not pull requests in this repository. The [public baseline](https://github.com/idocarmi1/lifealong-frontend/commit/5392b1a07fde620b337566239bd22da2099cb59a) was published directly from the verified bundle. Its 13 commits form a linear history.

At the start of Stage 6A, `main` was the only published branch. The local `work` branch was created from the reviewed `origin/main`. No historical branches or reviews were reconstructed.

## Intended workflow for public changes

`main` holds reviewed work. Prepare changes on `work` and keep publication a separate, explicitly approved decision. The diagram describes the review process. It makes no assumption about GitHub enforcement.

```mermaid
flowchart TB
    Work["work · scoped changes"] --> Validate["Validation · lint, build and scope checks"]
    Validate --> Review["Review · inspect behavior and diff"]
    Review -->|Changes needed| Work
    Review -->|Approved to commit and push| Publish["Logical commits on work"]
    Publish -->|Authorized to open| PR["Pull request targeting main"]
    PR -->|Changes requested| Work
    PR -->|Explicit merge approval| Main["main · reviewed baseline"]
```

## Review and publication

1. **Confirm the target.** Check the remote URL, branch, working tree and staging area. Fetch and compare branch tips. If `work` exists, inspect both sides of its divergence from `origin/main` before changing anything.
2. **Keep changes reviewable.** Group files by purpose. Keep a screenshot set with its preview links. Explain the reason for a change and record limitations. Avoid mixing a UI change with documentation maintenance.
3. **Validate locally.** Run `npm run lint`, `npm run build` and `git diff --check`. Inspect untracked files separately. For UI changes, exercise the affected routes with keyboard input, RTL layout and large text. For documentation, verify links, images and diagrams.
4. **Review before saving.** Compare the change list to the approved scope and inspect it for sensitive data. After approval, stage named paths only. Check `git diff --cached --name-status` and `git diff --cached --check` before each logical commit.
5. **Publish for review.** With permission, push `work` normally and verify its remote tip. When authorized, open a pull request against `main` with the scope, checks, screenshots and known gaps. Resolve review findings on `work` and repeat validation.
6. **Merge only after approval.** Review the final comparison and confirm the target. After an approved merge, fetch and verify the published branch and README. Publishing repository content does not deploy the application.

The [DevSecOps roadmap](devsecops-roadmap.md) describes how automation could support these decisions.
