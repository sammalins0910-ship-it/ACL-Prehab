---
name: mobile-app-development
description: Build, improve, test, deploy and maintain mobile-first web apps and installable PWAs with repeatable, low-friction updates, privacy protection and reliable local data persistence.
---

# Mobile app development and maintenance

## Workflow
1. Establish the user's actual goal, device, data needs and existing project. Use existing authorized repository access; inspect current files and branch head before editing. Prefer a small targeted change over rebuilding a working app.
2. Keep the experience mobile-first: readable text, accessible touch targets, safe-area padding, responsive layout, clear states, usable offline where appropriate.
3. For static applications prefer a simple static host such as GitHub Pages when it satisfies requirements. Avoid paid agents, unnecessary infrastructure and recurring costs unless requested. Verify current permissions and deployment capabilities rather than assume them.
4. Separate public source code from private user data. Never commit health logs, backups, credentials, private identifiers or secrets to a public repository. Explain local storage limitations, origin changes and backup/restore. Keep stable storage keys and schema compatibility, test migrations with synthetic data, never clear storage for a visual update.
5. For PWAs maintain manifest identity, relative paths, icons and service worker scope; bump the shell cache on releases and verify the online and offline update path. Do not tell users to remove installed apps as a first troubleshooting step: this can risk local data.
6. For exercise visuals use clear, accurate, exercise-specific depictions of equipment and relevant movement positions. Prefer verified references or reviewed original illustrations, not decorative generic stick figures. Unknown exercises should have no misleading demonstration. Clinical guidance must remain separate from illustrations, and injury-specific plans require appropriate clinical review.
7. Check actual source for privacy, syntax, functional regressions, accessibility, mobile layout and storage compatibility. Test with synthetic records, not the user's private data. Clearly disclose tests that could not be performed.
8. Publish through authorized repository commits, preferably a single coherent commit. Inspect the deployment result for the exact commit and verify the live URL when possible. Distinguish local edits, repository commits, deployment previews, successful publishing and device testing. Do not claim a change is live without evidence. Avoid asking users for manual ZIP uploads when authorized direct publishing is available.
9. Keep the same URL for updates unless a migration is explicitly requested. Provide concise release notes, any remaining user action and limitations. Do not promise work outside the current turn.

## Continuous improvement
After a meaningful release, failure, user correction or workflow change, review what was actually learned. Add concise, transferable and verified lessons to this skill if useful; remove obsolete instructions and commit changes with a clear message. Do not record sensitive user details or raw workout logs here. Distinguish verified facts from hypotheses. Never claim ongoing learning, memory, publishing or monitoring unless the capability actually exists. For future repositories, reuse this skill by copying or explicitly loading it in the new project.

## Lessons from initial setup
- Repository authorization, repository visibility, and hosting configuration are distinct. Check them before promising automation.
- A successful hosting build is not the same as a tested phone experience.
- Preserve the data store and origin during ordinary app updates. Back up and restore when moving domains.
- If source art from an earlier deployment cannot be recovered, say so rather than claiming to reproduce it.
- When a user requests direct app updates, check connector access before proposing manual uploads.

- Treat exercise diagrams as instructional UI: give each movement sufficient screen space, differentiate the figure from equipment, show two meaningful positions with labels, match exact exercise names, and review actual rendered art before calling it improved. Small single-pose pictograms can be illegible on a phone.

## Direct updates and saved-plan migrations
- When asked to update an existing app, edit the actual authorized repository and deploy through its existing publishing pipeline. Do not deliver a local file or ZIP as a substitute; if direct access fails, disclose the blocker. Read the latest repository source, never a stale local copy. Confirm the exact commit and deployment status before saying the app is live.
- A changed default template does not automatically replace a saved local plan. For intentional programme updates, implement a one-time versioned migration of the affected day only, preserve logs and prior templates, and test the upgrade with synthetic saved data including repeated launches and old backups. Re-review clearance for materially changed clinical plans. Keep storage keys, approved unaffected days and existing art unchanged. Avoid overwriting user data or removing the Home Screen app.

## Exercise update acceptance criteria
- Every new or changed exercise must ship with its own accurate, full-width, two-position silhouette illustration in the same release as the routine change. Match the exact exercise variant (including single-leg versus double-leg and equipment), label the movement stages, and preserve the visual style of the existing approved illustrations. Never reuse a misleading pose or a generic stick figure. If accurate artwork cannot be provided or verified, explicitly disclose the missing illustration rather than claim the release is complete. Check every new exercise name against its illustration mapping before committing.

- On each release, increment the visible version, the update check's current version, version.json and the service worker cache version together. Verify that they match. Check the installed PWA on foreground return, page show and reconnect. Use fresh version requests, guard against reload loops, avoid reload while editing, and keep a manual update button. Never delete the installed app or clear storage to solve an update problem without a confirmed backup.

- Separate retrospective logging from prospective clinical safety guidance: users must be able to record a workout they already performed even when a safety warning is active. Keep safety checks, review requirements and symptom warnings intact; explicitly distinguish recording completion from clearance to train. Test completion with missing checks, active warnings, completed sessions and cancellation. Never require users to falsely confirm clinical approval merely to log historical activity.

- Include exercise-specific primary muscles, secondary/supporting muscles and a plain-language expected sensation guide with every new exercise and its illustration. Do not imply that muscle burn is necessary or proves correct form; distinguish muscle effort from pain, cramping and instability. Never invent guidance for unknown custom exercises. Validate complete mapping for all built-in exercises before release.

- For timed exercises, clearly label seconds or minutes in workout entry, prior sets and progress history, and disable load inputs when inappropriate. Keep backward-compatible stored set fields and test units across views. When adding a workout day, preserve all other days and previous logs, snapshot the previous day template and migrate already-installed plans only once.

- When a user requests progression starting next week, use a dated effective change and retain a snapshot of the current template for historical dates. Keep old exercise names, illustrations, units, logs and approvals for prior sessions. Test migration from the immediately preceding release and fresh or older installs, with new clinical clearance separate from historical approval.
