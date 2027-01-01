# Job Application Portal

Angular 22 practice portal with Bootstrap 5 and Vitest. Run from the project directory in PowerShell with Node.js 24 and npm installed.

```powershell
# Only on a fresh checkout or when dependencies need restoring
npm.cmd ci

npm.cmd start
```

Open http://localhost:4200. The home page links to the application form and the current session's applications. Refreshing the page clears all submissions. Use fictional details. There is no backend or authentication.

On **Apply Now**, load the sample, enter matching practice passwords and check consent. Try switching to Fresher, adding skills or projects, updating the address and resetting. Submitted applications can be searched by name, filtered by role, viewed and deleted.

The standalone pages demonstrate lazy routes, typed nested reactive forms, group and array validators, conditional validation with valueChanges, setValue, patchValue, reset, a root service with signals, and built-in and custom pipes. Only username and consent are kept from the account group.

## Verification

```powershell
npx.cmd tsc --noEmit
npx.cmd tsc -p tsconfig.app.json --noEmit
npm.cmd run build
npm.cmd test -- --watch=false
```

See [the completion report](PROJECT_COMPLETION_REPORT.md) for the audit, scenarios and results.
