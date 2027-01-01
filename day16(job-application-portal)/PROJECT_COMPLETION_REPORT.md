# Job portal verification

## Initial audit

| Area | Status | Findings |
|---|---|---|
| Angular startup, DI, router provider, Bootstrap | Completed | Standalone Angular 22, Bootstrap CSS and JS configured |
| Shell, navigation and responsive design | Partial | CLI placeholder and outlet, empty routes |
| Home, apply, list, details, fallback, header and footer | Missing | No portal pages |
| Typed groups, built-in and custom validators, arrays, conditional logic, demonstrations | Missing | No form code |
| Models, service, search, delete, formatting and custom pipe | Missing | No data layer |
| QA and documentation | Partial | Two passing starter tests and CLI README |

Baseline production build passed at 530.72 kB with a 500 kB warning. No broken imports or compilation failures found. BankingManagement is a separate C# project outside the Angular source tree.

## Final verification matrix

Paths below are relative to src/app unless indicated. Each row is implemented. Results reflect automated tests and headless browser checks.

| Requirement | Files | Verification and result | Limits |
|---|---|---|---|
| Reactive Forms | pages/apply.ts, pages/apply.html | Passed. Four typed groups, numeric controls, radio and checkbox bindings, invalid submission guard, successful submit in Chrome | Practice data only |
| Built-in validators | pages/apply.ts, components/feedback.ts | Passed. Required, requiredTrue, email, minlength, maxlength, pattern, min and max exercised through form tests for empty fields, contact data, school and salary boundaries | Length and pattern overlap on phone and PIN |
| Custom validators | validators/application.validators.ts and .spec.ts | Passed. Independent name, domain, age, username, strength and group match tests. Includes birthday, invalid dates, exact domain and individual strength rules | Feb 29 birthdays advance March 1 in non-leap years |
| Dynamic arrays | pages/apply.ts and .html | Passed. Skill limits, trimmed case-insensitive duplicates, required controls, optional projects, description length and web URL tests | URLs checked for syntax only |
| Conditional validation | pages/apply.ts | Passed. Repeated toggles, positive experience, required company and notice, omitted fresher data. Subscription ends on destruction | None known |
| Methods and properties | pages/apply.ts and .html, components/feedback.ts | Passed. Sample setValue, address patchValue, reset, push, removeAt, markAllAsTouched, getRawValue. Status shows validity, interaction and array counts. Feedback reads errors and experience uses value | Progress counts valid sections, including optional projects |
| Application list | pages/applications.ts | Passed. Rendered records, combined search and role filtering, cancelled and confirmed deletion, empty state, details link in Chrome | Current tab only |
| Application details | pages/details.ts, pipes/experience.pipe.ts | Passed. Routed ID lookup, projects, INR, missing and malformed IDs. Date and experience pipes rendered | No live repository link checks |
| Application service | models/application.ts, services/application.service.ts | Passed. Root DI, navigation retention, unique IDs after deletion, account allowlist and deletion tested through routed components | Browser refresh clears records by design |
| Bootstrap and responsive design | ../../angular.json, ../styles.css, components/header.ts, pages/home.ts, app.html, app.routes.ts | Passed. Chrome checked mobile menu, feedback, buttons, home, form, list and details at 375, 768 and 1366 CSS pixels. No document overflow, console errors or uncaught exceptions observed | No physical-device, screen-reader or cross-browser review |

## Changes

Kept the Angular CLI project, standalone bootstrap, router provider, Bootstrap CSS, existing dependencies, and both original test purposes. The title test now navigates home and checks the actual portal heading. Replaced the CLI placeholder with the portal shell and footer. Angular handles menu state, so the unused Bootstrap script bundle was removed. Lazy routes reduce initial loading without raising budgets.

- Modified angular.json, README.md, src/styles.css and src/app/{app.ts, app.html, app.routes.ts, app.spec.ts}.
- Created this report and the component, model, page, pipe, service and validator files listed above, including pages/apply.spec.ts and validators/application.validators.spec.ts.
- No dependency installation or backend. Sample credentials and agreement are deliberately blank. Use fictional data. The form clears after submission.

## Commands and results

- `npx.cmd tsc --noEmit` and `npx.cmd tsc -p tsconfig.app.json --noEmit` passed. The second command checks application files directly because the root config uses references.
- `npm.cmd run build` passed. Initial bundle 498.63 kB, estimated transfer 96.55 kB. No budget warning.
- `npm.cmd test -- --watch=false` passed all 21 tests across three files.
- `npm.cmd start -- --port 4218` served http://localhost:4218. Automated headless Chrome used DOM clicks and input events with viewport resizing. After correcting the harness to use matching temporary credentials, two runs passed. No manual visual testing performed.
- For normal development run `npm.cmd start` and open http://localhost:4200. See README.md for setup.
