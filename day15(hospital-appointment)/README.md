# CarePlus Multi-Speciality Hospital
**Your Health, Our Priority**

A student project for booking and managing fictional outpatient appointments. Built with Angular 22 standalone components, TypeScript, template-driven forms, Bootstrap 5 and Bootstrap Icons.

## Quick start

Tested with Node 24.18 and npm 11.16. Run from the folder containing package.json.

```sh
npm ci
npm start
```

Open [CarePlus](http://localhost:4200/home). To use another port, run `npm start -- --port 4215`.

## Try a visit

1. Choose Cardiology on the home page. The booking form should show two cardiologists.
2. Enter Demo Patient, demo@example.com, 0123456789 and age 30. Select a gender, doctor, today's date and 11:00. Enter “Routine follow-up” and accept the demo terms.
3. Submit. Check the confirmation, empty form, history card and counts.
4. Search for DEMO and choose Neurology. Clear filters to see the card again.
5. Cancel and confirm. The red card stays in history and the cancel button becomes disabled.

## Scope

Use fictitious data only. There is no authentication, API, database, real scheduling or availability check. Dates before today are rejected. Times are required but are not restricted to clinic hours. A TypeScript array retains visits while navigating between pages in the same app. Refreshing or closing the page clears all records and restarts IDs.

## Project map

- src/main.ts bootstraps the app using src/app/app.config.ts.
- src/app/app.routes.ts maps /home and /appointments. Other paths redirect home.
- src/app/pages contains the home page and lazy-loaded appointment dashboard.
- src/app/components contains the shared navigation, footer, form, list, card and summary.
- src/app/models/appointment.ts defines form data and stored records.
- src/app/data/hospital-data.ts contains five departments, ten fictional doctors and the brand.
- src/styles.css imports Bootstrap and Bootstrap Icons and defines shared styles.
- public/images contains two generated illustrations of fictional hospital staff and facilities, plus careplus.svg. To change the photos, replace doctor-team.png and hospital-building.png with licensed landscape PNGs of the same names. Missing photos fall back to icons.

## Verification

```sh
npm test -- --watch=false
npm run build
```

The suite covers routing, invalid dates, submission, reset and cancellation. Production output goes to dist/hospital-appointment/browser. Configure static hosting to serve index.html for Angular routes. The initial warning budget is 650 kB for the app including Bootstrap and its icon stylesheet. The build error limit remains 1 MB.

See [the training guide](TRAINING.md) for the architecture, a walkthrough, manual checks and interview practice.