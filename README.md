# ServiceNow Operational Intelligence Portal Prototype

This repository contains a React prototype for the "Portal Slice Prototype" evaluation. It recreates the editorial, compliance-focused dashboard direction while keeping the implementation structured enough to discuss component design, data contracts, state handling, and ServiceNow translation.

## What is included

- A working React/Vite prototype in `src/`
- Explicit loading, empty, error, and active-data states
- Account switching to show how the page binds to different client datasets
- Submission notes in-repo: `TECHNICAL_NOTE.md`, `AI_USAGE.md`
- Testing approach: **Testing approach** section in this README
- See `TECHNICAL_NOTE.md` for hierarchy and data contract

## Assumptions

- The portal is a client-facing operational overview, not a full analyst workstation.
- The page needs to support multiple customer accounts with similar contracts but different values.
- The prototype should favor clear presentation and thin-slice depth over broad navigation completeness.
- A live ServiceNow instance is not required, so the data layer is mocked but shaped like a production view model.

## Major tradeoffs

- I used plain React with CSS tokens instead of introducing a heavier UI system so the structure stays legible during review.
- The prototype is intentionally a single page with focused interactions rather than a multi-route portal.
- The findings feed is mocked synchronously, but the loading/error/empty behaviors reflect how async data resources would behave.

## Local review

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use the state toggle to switch between `Active data`, `Loading`, `Empty`, and `Error`.

## Validation

```bash
npm run build
npm run test
```

## Testing approach

### What is covered now

The repo includes lightweight component tests with Vitest and Testing Library:

- default render shows the active dataset
- switching to the empty scenario updates findings and remediation sections
- changing the account selector swaps the page title and account-specific findings

### What I would test next

- asynchronous loading and retry behavior around a mocked fetch boundary
- accessibility checks for headings, table semantics, button names, and keyboard navigation
- visual regression coverage for the four supported portal states
- contract tests for view-model generation so ServiceNow-backed responses cannot silently break the UI

### ServiceNow-specific testing

If this moved into ServiceNow, I would add:

- server-side tests for the API or data-resource transformation layer
- ACL and persona validation to confirm client data is partitioned correctly
- end-to-end checks for portal rendering against representative account datasets

## What I would do next with more time

- Add URL-driven state for account and scenario selection.
- Implement chart components with real trend history instead of static summary values.
- Add accessibility review passes for keyboard navigation, focus order, and reduced-motion support.
- Introduce a mock API boundary and request tests around asynchronous behaviors.

## What would be different inside ServiceNow

- The current app uses standalone React components; a platform version would be adapted into UI Builder / Now Experience or Service Portal patterns.
- Mock data would be replaced by Data Resources, Scripted REST APIs, Script Includes, or integration-backed tables.
- Customer and account isolation would be enforced through ACLs, user criteria, and server-side filtering rather than trusting client state.
- Loading, empty, and error states would be driven by real platform and integration behavior, including partial failures.
- Testing would extend beyond UI rendering into ACL validation, server-side contract checks, and query or integration performance.

## Submission note

The prompt asks for a 2-minute video. No video artifact is generated in this repo; that would need to be recorded separately.

Everything else for the written submission (README, technical note, AI usage, tests) lives in this repository so reviewers can use a single link or clone.
