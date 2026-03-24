# Technical Note

## Component hierarchy

The page is intentionally split into coarse-grained portal components instead of one monolithic dashboard file:

- `App`
  - owns selected account and selected scenario
  - builds a normalized portal view model
- `Header`
  - top-level global navigation and primary CTA
- `Sidebar`
  - left rail for portal sections
- `DashboardPage`
  - page composition layer
  - delegates content rendering by concern
  - `SummaryCards`
  - `ScorePanel`
  - `SecurityPanel`
  - `FindingsSection`
  - `ActionsSection`
  - `ServiceNowNote`

This separation keeps the page composition obvious and makes later translation into ServiceNow widgets or Next Experience components more straightforward.

## Data contract

The prototype uses a single view-model builder in `src/data/mockPortalData.js`. Each account resolves to a contract shaped roughly like:

```js
{
  id,
  name,
  title,
  description,
  lastUpdated,
  state,
  summaryCards: [
    { label, value, trend, trendTone, status? }
  ],
  score: {
    value,
    label,
    narrative
  },
  breakdown: [
    { label, value, note }
  ],
  securitySummary: [
    { label, value, note, icon, tone }
  ],
  findings: [
    {
      id,
      title,
      summary,
      severity,
      severityTone,
      asset,
      detectedAt,
      status,
      statusTone
    }
  ],
  actions: [
    { id, title, meta, cta, tone }
  ],
  serviceNowNotes: [
    { title, body }
  ]
}
```

## State handling

The page supports four explicit states:

- `active`: full data shown
- `loading`: skeleton placeholders preserve layout stability
- `empty`: findings and action areas become healthy-state empty containers
- `error`: the rest of the page remains usable while degraded feeds surface error messaging

This is deliberate. In operational portals, failures are often partial, so the UI should degrade by section rather than collapse globally.

## ServiceNow adaptation

Inside ServiceNow, I would keep the same view-model shape and change the source:

- Fetch account-specific data through Scripted REST APIs, GraphQL, or Data Resources depending on platform constraints.
- Map the components to Now Experience or Next UI components where possible, keeping the same information architecture.
- Move filtering, pagination, and authorization checks server-side.
- Preserve state-specific rendering logic so portal users receive consistent UX even when a backing data resource fails.

## What would be different inside ServiceNow

This prototype is implemented as a standalone React app so the interaction model and information architecture are easy to review. A production ServiceNow version would keep the same core UX decisions, but several parts of the implementation would change.

1. **Framework and rendering model**
The current version uses plain React components and custom CSS. In ServiceNow, I would target UI Builder / Now Experience components or Service Portal widgets depending on the required runtime. That means some custom layout and controls would be replaced by platform-native composition patterns instead of shipping a fully custom application shell.

2. **Data sourcing**
The prototype uses local mock data shaped as a normalized portal view model. In ServiceNow, that data would come from Data Resources, Scripted REST APIs, Script Includes, or integration-backed tables. I would preserve the same frontend contract shape, but populate it from server-managed resources instead of frontend mocks.

3. **Security model**
The account selector in this prototype is only a presentation control. In ServiceNow, client separation would be enforced through ACLs, user criteria, role checks, and server-side query constraints. The browser should never be trusted to decide which customer dataset is available.

4. **Server-side transformation**
This React version formats several UI-friendly values directly in the client. In ServiceNow, I would move more normalization and aggregation into the server layer so the UI receives a stable, presentation-ready contract. That reduces duplication across widgets or pages and makes the portal easier to maintain.

5. **Platform-aware interactions**
Some interactions that are easy in standalone React may need to be adapted to fit UI Builder event wiring, Now Experience component capabilities, or portal widget lifecycles. I would preserve the same information architecture and state behavior, but I would not assume every custom interaction deserves a one-to-one implementation.

6. **Operational state handling**
The loading, empty, and error states in this prototype are controlled manually for demonstration. In ServiceNow, those states would be driven by real async behaviors such as slow integrations, partial API failures, ACL-restricted results, or genuinely empty operational datasets. I would keep section-level degradation so one failed feed does not collapse the entire portal.

7. **Testing scope**
The prototype is tested mainly at the UI level. Inside ServiceNow, the testing scope would expand to include ACL validation, role-based visibility, server-side contract checks, query performance, and integration fallback behavior in addition to frontend rendering.

8. **Deployment and maintainability**
This repo can be built and served like a normal React app. A ServiceNow implementation would need platform packaging, instance promotion, environment-aware configuration, and alignment with platform governance. Keeping the component boundaries small makes that translation more manageable.

In short, the standalone React build proves the UX direction, component hierarchy, and data contract. The ServiceNow version would preserve those decisions while shifting data access, security, and delivery into platform-native patterns.
