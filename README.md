# Intersection Incident Manager

A single-page tool for a city traffic operator to track incidents at intersections and handle the most urgent ones first.

## What it does

- **Table of incidents** with intersection, type, severity, status and time reported. Rows are sorted by urgency and color-coded by severity.
- **Report an incident** with a validated form (intersection, type, severity).
- **Update** an incident: advance its status Open → In Progress → Resolved, or change its severity inline.
- **Filter** by status and severity.
- **Summary cards**: active incidents, critical count, active count per severity, and the oldest unhandled incident.
- **Toast messages** confirm every change.
- Data is saved in `localStorage` and survives a refresh. The first load shows sample data.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

To reset to the sample data, run `localStorage.removeItem('incidents:v1')` in the browser console and reload.

## Key decisions

- **Stack:** React, TypeScript, Vite, MUI with a custom theme (`src/theme.ts`), `react-hot-toast`.
- **Urgency order** (`compareIncidents` in `src/utils.ts`): active before resolved, then severity, then Open before In Progress, then oldest first. Resolved incidents go last, newest update first. There is one fixed order, with no column sorting, so the most urgent incident is always at the top.
- **Logic is separate from UI:** sorting, filtering, summary and validation are pure functions in `src/utils.ts`. Persistence is in `src/storage.ts`. State and toasts are in `src/useIncidents.ts`. Components only render.
- **No state library:** one hook with `useState` is enough.
- **Storage:** a missing key loads the sample data. Unreadable data resets to an empty list with an error toast, so fake incidents never mix with real ones. A failed save keeps working in memory and shows a toast.

## Assumptions

- Intersection is free text, with suggestions from intersections already used.
- Status only moves forward. There is no reopen and no delete.
- "Update" means status and severity. Severity can't be changed once an incident is resolved.
- Filters are single-select. The summary ignores them and always shows the whole situation.
- If a new incident would be hidden by the current filters, the filters are cleared.
- "Oldest unhandled" means the oldest Open incident (not In Progress).
- Time reported is set automatically when the incident is created.

## What I'd do next

- Unit tests for the sorting, filtering and validation functions.
- Edit an incident's details, reopen resolved incidents, and an activity history.
- Keep data in sync across browser tabs.
- Move storage to a backend API, with login and per-user history.
- Search by intersection, column sorting, and a map view.
- Split the bundle (it is about 550 kB) with dynamic imports.
