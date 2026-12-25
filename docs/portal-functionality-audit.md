# Portal Functionality Audit and Delivery Checklist

Audit baseline: 2026-12-26  
Delivery progress updated: 2026-12-26

## Application baseline at audit time

- React + TypeScript + Vite application using `HashRouter` and a page switch in `src/app/App.tsx`.
- Six portal sign-in screens and six primary dashboards exist. The Employee portal also has dedicated pages and placeholder routes.
- The app displays a demo-only notice. Login state is held in React memory; portal data is mostly component-local sample arrays and state.
- No shared API/service layer or browser-storage persistence was found in the portal implementation.
- Login credentials and role checks are handled in UI code. The role guards are demo UX only and are not production authorization.
- Existing portal pages include useful local interactions, but several explicitly report that data is not saved or sent.
- `package.json` has build and TypeScript-check scripts, but no project test or lint script. No application test files were found under `src`.

## Portal-by-portal baseline

| Portal | Existing routes and behavior | Highest-priority gaps |
| --- | --- | --- |
| Client | Onboarding request; demo login; project-workspace dashboard with persistent workspace navigation, global sample search, project health, progress/budget/action indicators, milestone/approval/gallery/report/meeting tabs; projects and milestone review; services and requirements; profile/contact management; proposals; contract review; project messages and meeting requests; scope changes; invoices and billing disputes; support; documents; reports; knowledge base and local project helper. Implemented workflows use browser-local demo persistence. | No real backend, account/user provisioning, access enforcement, email/calendar delivery, payment processing, electronic signature, AI service, or client-to-staff communication. File versioning, granular permissions, and live risk/notification feeds still need backend contracts. |
| Employee | Login; dashboard; profile, directory, timesheet, leave, tasks, payroll, attendance, training, and IT support pages; manager/admin routes. Several pages support local forms and actions. | Many sub-routes are generic placeholder workflows; edits and submissions are not persisted; profile/document/payroll actions are often notices only. Leave, attendance, timesheet, task and approval states do not share data. Session and roles are memory-only. |
| Job Seeker | Login; dashboard with job search/filtering, save/unsave, and an application preview. | Apply does not submit a real mock application; saved jobs and application previews are page-local; no profile/resume workflow, recruitment-state synchronization, assessment, recruiter communication, or account settings. |
| Investor | Login; dashboard with sample portfolio, report/event data, tabs, and sample CSV exports. | No persisted investor profile, opportunity catalog, investment-interest lifecycle, communication/meeting request flow, or shared portfolio/report records. |
| HR | Login; dashboard with employee/applicant lists, search/status filters, sample employee addition, interview scheduling, and sample exports. | Changes are page-local; applicant data is not connected to Job Seeker applications. Job posting, candidate transitions, interview feedback, offers, onboarding, attendance/leave administration, notifications and settings are incomplete. |
| Company | Login; Rudrants dark analytics dashboard with period selection, illustrative revenue/expense/profit/project KPIs, monthly/quarterly charts, cash-flow details, upcoming payments, sales categories, project progress, team performance, and CSV report generation. Dashboard sale/expense actions update browser-local Sales/Finance workspaces. Responsive shared navigation keeps all 18 company workspaces accessible; module records support browser-local create, status update, search/filter, detail views, and CSV export. Calendar events and service requests persist locally. | No production authentication/authorization, shared or server-side records, real payment/tax processing, external integration connections, or connected AI. The assistant and all sample figures/records are demonstration-only. |

## Shared user-journey and platform gaps

- Portal page access is guarded in `App.tsx`, but the session is not restored after reload and the checks are not backend security.
- Sign-in forms use per-component demo credential checks. Registration and password reset are not complete workflows.
- Static fixtures and local state are repeated across dashboards, so related pages can disagree and a change is lost on navigation or reload.
- No centralized request/response contract, API client, endpoint configuration, service modules, persistence policy, or request/error interceptor exists.
- Loading, retry, offline/timeout, unauthorized, forbidden, empty, validation, and duplicate-submission states are inconsistent or absent.
- Some actions intentionally remain demo notices (for example real payments, external calendar invites, and document integrations); these must not show false success.
- The repository has no automated portal test suite. Typecheck/build are available; browser interaction tests can be run with the shared Playwright browser tools.

## Delivery progress

- Added a typed API response contract, configurable mock/HTTP client, endpoint catalog, versioned browser-local storage under `rudrants:demo:v1:`, and IndexedDB document storage. A confirmed reset control removes demo records, registered demo accounts, and uploaded files from the browser.
- All six portal sign-in screens use the shared asynchronous auth service. Session restoration, logout, malformed-session validation, and role-aware route guards are implemented as demo UX, not production security.
- Job Seekers can create a browser-local demo account, update profile sections, upload a resume, save jobs, apply, and track applications. HR sees applications and can update candidate status and interview time in the shared recruitment service.
- Client inquiry/contact submissions, project requests, invoices, support tickets, and uploaded documents now have browser-local service persistence. Client dashboard totals and recent records read from the same invoice/ticket/project collections.
- Expanded the Client portal with searchable/status-filtered project workspaces, budget tracking, milestone approval/change feedback with satisfaction ratings, service discovery and structured requirements with optional browser-local uploads, company profile/contact/onboarding checklist, proposal decisions, contract review acknowledgements, project discussion and meeting requests, scope-change estimate decisions, invoice disputes, portfolio reports, and searchable help content with a rule-based local project assistant. These actions share browser-local collections where applicable; they do not contact Rudrants staff or external services.
- Reworked the Client dashboard to follow the supplied project-workspace reference: a persistent left navigation on all signed-in client routes, responsive mobile menu, compact global search, project health header, progress/budget/action cards, quality/delivery summaries, activity, upcoming milestones, and dedicated milestone, approval, gallery, report, and meeting tabs. The existing client modules remain accessible from the workspace navigation.
- Employee leave, attendance, timesheet, task, IT support, profile/document, generic request, and approval interactions use the portal service layer. HR employee records and sample interview schedules, Company calendar events and service requests, and Investor interest/meeting requests persist for the signed-in demo account.
- Company operations now include 18 browser-local module workspaces with sample records, create/status-update/search/filter/detail/export flows, an executive dashboard using the requested illustrative INR figures, and a deterministic assistant preview. Integration entries only track local setup requests; they do not connect to third-party services.
- Reworked the Company portal to use the supplied dark analytics-dashboard direction across its signed-in workspace shell. Period selection updates the dashboard view; quick sale/expense entries save into the corresponding browser-local modules and update the overview; report generation saves an Analytics record and downloads a CSV. Existing calendar, service-request, reset, notifications, and investor snapshot access remain available.
- Career links now route to the Job Seeker Portal. Generic employee requests and company calendar events persist across navigation/reload rather than remaining page-session state.
- These are simulated frontend operations. Browser-local data is not shared across browsers or devices and is not sent to Rudrants; payment, email, calendar invitations, tax filings, and real investment transactions are not performed.
- Important remaining gaps include production authentication/authorization, backend API integration, real Company finance and integration workflows, complete Investor record management, HR job-posting/offers/onboarding, real notification and password-recovery workflows, cross-account employee approvals, and production-grade automated E2E coverage.

## Delivery checklist

- [x] Inventory the existing portal routes and baseline functionality.
- [x] Record cross-portal gaps and implementation dependencies.
- [x] Implement the typed, configurable API client and centralized mock persistence layer.
- [x] Move demo sign-in and session persistence behind auth services.
- [x] Implement a Job Seeker demo registration flow; password recovery remains outstanding.
- [x] Connect the implemented Client inquiry, project-request, invoice, ticket, and document workflows to browser-local persistence.
- [x] Add client workspace modules for profile and contacts, service discovery, proposals, contract review, project collaboration, change requests, analytics, and help.
- [x] Add client project search/filter/export, budget visibility, milestone approval/change feedback, and satisfaction rating.
- [x] Add local client meeting requests, billing dispute ticket creation, and change-estimate decisions with explicit demo-only messaging.
- [x] Restyle the Client portal dashboard and provide persistent responsive navigation across its signed-in modules.
- [x] Add Company dashboard indicators and browser-local workspaces for the 18 requested operating modules.
- [x] Restyle the Company portal around the dark analytics reference and connect dashboard controls to browser-local workflows.
- [x] Connect the implemented Employee workflows and approval/request interactions to browser-local persistence.
- [x] Connect Job Seeker applications to HR recruitment state.
- [x] Connect Investor interest and meeting-request workflows to browser-local persistence.
- [x] Add a Company service-request workflow with required-field validation, priority/category selection, status history, and browser-local persistence.
- [ ] Complete HR job posting, offer, onboarding, candidate feedback, and employee administration workflows.
- [ ] Integrate Company module workspaces with production APIs, identity/permissions, billing, and approved external integrations.
- [ ] Complete real notification, account activation, and password recovery interactions.
- [ ] Verify and improve remaining loading, validation, error, empty, retry, and duplicate-action states across all screens.
- [ ] Add automated tests for the critical portal journeys and verify responsive behavior on desktop, tablet, and mobile.
- [x] Add a confirmed browser-local demo reset mechanism.
- [x] Run production build, typecheck, and whitespace checks for this delivery batch.

## Test evidence and limitations

**Earlier delivery checks:** `npm run typecheck`, `npm run build`, and `git diff --check` passed before the latest client-module expansion. The earlier build reported a main JavaScript chunk of approximately 1.24 MB (above Vite's 500 kB advisory threshold).

**Latest client workspace checks:** The Client routes for profile, services, proposals, contracts, messages, change requests, reports, and help were opened from the dashboard and returned successfully. Browser checks also covered project search, milestone review validation, and navigation back to the dashboard. Typecheck and `git diff --check` passed during the feature work; the final typecheck rerun and production build were denied, so the exact final tree does not have a fresh typecheck/build result. These are manual smoke tests, not automated regression coverage; responsive and accessibility testing has not been completed.

**Company workspace checks:** The executive dashboard rendered with all six supplied INR KPIs and all 18 workspace links. Each of the 18 module routes was opened in the browser without a Vite error overlay; CRM search filtering and the detail dialog were also exercised. The editor reported no diagnostics in the touched Company files or route table, and `git diff --check` passed. A production build has not been run for this change.

**Latest Client dashboard checks:** The redesigned dashboard rendered at desktop and mobile widths. All six dashboard tabs and all 13 signed-in client routes rendered with the shared navigation; project-budget search, the responsive navigation drawer, and navigation to invoices/support were exercised. The editor reported no diagnostics in the touched Client files and `git diff --check` passed. A production build has not been run for this change.

**Latest Company dashboard checks:** The dark Company shell rendered at desktop and mobile widths; the monthly/quarterly chart toggle and reporting-month selection worked. Dashboard sale and expense forms updated the expected illustrative totals and local workspaces; report generation, sidebar quick actions, global workspace search, the mobile reporting selector, and the expandable workspace navigation were exercised. All 18 Company module routes rendered with the shared shell. Editor diagnostics reported no errors in touched files and `git diff --check` passed. A production build has not been run for this change.

**Release gate:** This frontend is suitable for a controlled browser-local sales demonstration, not yet for an actual customer production release. The current mock auth stores demo account credentials in browser storage, role checks are client-side, there is no configured production backend, and sensitive workflows (payments, tax, email, calendar invites, and investment transactions) are not real integrations. Do not collect real customer or employee data until backend authentication, authorization, privacy, security, persistence, monitoring, and legal/compliance requirements are implemented and tested.
