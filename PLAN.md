# Intersection Incident Manager — Plan

Stack: React + TypeScript + Vite + MUI (custom theme). Data: localStorage. Out of scope: backend, login, delete, map.

## 1. Data model

```ts
type Severity = 'critical' | 'high' | 'medium' | 'low';
type Status = 'open' | 'in_progress' | 'resolved';

interface Incident {
  id: string;           // crypto.randomUUID()
  intersection: string; // free text, e.g. "Main St & 5th Ave"
  type: 'accident' | 'signal_failure' | 'road_hazard' | 'congestion' | 'other';
  severity: Severity;
  status: Status;       // defaults to 'open'
  description?: string; // optional
  reportedAt: string;   // ISO timestamp
  updatedAt: string;    // ISO timestamp
}
```

- localStorage key: `incidents:v1`. It holds the whole array as JSON.
- Seed about 8 sample incidents on first load, when the key is missing, so the UI isn't empty during review.
- **Sorting** (one fixed order, no clickable column sorting):
  1. Active (Open, In Progress) before Resolved.
  2. Severity: critical > high > medium > low.
  3. Status: Open before In Progress (someone is already working on the latter).
  4. `reportedAt`: oldest first (the longest-waiting incident is the most urgent).
  5. Resolved group only: most recently updated first (`updatedAt` descending), ignoring severity.

## 2. Components and file structure

```
src/
  main.tsx             # ThemeProvider + CssBaseline + <Toaster />
  theme.ts             # custom MUI theme (palette, severity colors, typography, shape)
  types.ts             # Incident, Severity, Status, label and color maps
  storage.ts           # load() / save() with try/catch and validation
  useIncidents.ts      # state hook: incidents, addIncident, advanceStatus, changeSeverity, synced to storage + fires toasts
  utils.ts             # sortIncidents, filterIncidents, computeSummary, timeAgo
  App.tsx              # layout, owns filter state
  components/
    SummaryBar.tsx     # KPI cards
    FilterBar.tsx      # status + severity selects, plus a "clear" button
    IncidentTable.tsx  # MUI Table, severity-colored left border, empty state
    StatusButton.tsx   # chip plus "advance" button (Open -> In Progress -> Resolved)
    SeveritySelect.tsx # inline select in the table row to change severity
    IncidentForm.tsx   # Dialog opened by a "Report incident" button
```

- **State:** a single `useIncidents` hook with `useState`, plus a `useEffect` that saves on change. No Redux or context.
- **Summary cards:**
  - Active (not resolved) count.
  - Critical active count, in red.
  - Open vs. in progress vs. resolved.
  - Oldest unhandled incident, e.g. "waiting 42m".
- **Severity colors:** defined once in the theme (critical = red, high = orange, medium = yellow, low = blue/grey). Use them in chips and on the row border.

### User feedback (toasts)

Library: `react-hot-toast` (small, one `<Toaster />` in `main.tsx`, call `toast.success(...)` anywhere). Style the toaster with theme colors via `toastOptions`.

| Action | Message |
|---|---|
| Report a new incident | `Incident reported: Main St & 5th Ave (High)` |
| Status change | `Main St & 5th Ave: Open → In Progress` |
| Resolved | `Main St & 5th Ave resolved` |
| Severity change | `Main St & 5th Ave: severity Medium → Critical` |
| Storage save fails | `toast.error("Could not save changes")` |
| Stored data corrupt on load | `toast.error("Saved data was unreadable and was reset")` |

- Toasts are fired from `useIncidents` (the only place that mutates data), so the UI components stay free of toast logic.
- Filter changes do not show a toast. They are instant and visible in the table.
- Position: top-right, 3s duration. The id is the incident id plus the action, so rapid repeated clicks replace the previous toast instead of stacking.

## 3. Edge cases

- **Storage:**
  - Key missing (first run): load the seed data.
  - Key present but corrupt, unparsable, or not an array: start with `[]` and show an error toast ("Saved data was unreadable and was reset"). Don't reseed, so fake incidents never appear in a real operator's view.
  - `save` is wrapped in try/catch (quota, private mode). On failure keep working in memory and show the "Could not save changes" toast.
- **Form:** trim the intersection and reject blank input. Cap lengths. Default severity to medium.
- **Status:** transitions only go forward, one step at a time. Resolved has no action button and shows a disabled "Resolved" label.
- **Filters:** a filter combination with no matches shows an empty state with a "Clear filters" action. Summary counts ignore the filters (they show the whole situation).
- **Time:** relative times ("5m ago") go stale, so re-render every 60 seconds with a small interval. Show the absolute time in a tooltip.
- **Sorting:** recomputed on each render. Changing status or severity re-sorts the row, which is expected, so the toast names the incident to help the operator find it.

## 4. Ambiguities and suggested assumptions

| Question | Assumption |
|---|---|
| Is the intersection free text or a fixed list? | Free text with `Autocomplete` (`freeSolo`) suggesting previously used intersections. Simple, and avoids inventing a city dataset. |
| Can an incident go back from Resolved to Open? | No. The spec says forward only, and "reopen" is out of scope. |
| Should resolved incidents be hidden by default? | No. Show them, sorted last, with a dimmed row. The operator can filter them out with the status filter. |
| Are filters single-select or multi-select? | Single-select with an "All" option. Simpler, and meets the spec. |
| What is "urgent"? | See the sort order in section 2: severity first, then Open before In Progress, then oldest first. Severity outranks status, so a critical In Progress incident stays above a low Open one. |
| Is `reportedAt` user-editable? | No, it is set to now automatically. |
| Is Edit (beyond status) needed? | Status and severity only (severity via an inline select, since the toast request mentions it). No full edit form. Changing severity on a resolved incident is disabled. |
| Which toast library? | `react-hot-toast`. Swap for `react-toastify` if you prefer, as the API is similar. |
| Is there seed or demo data? | Yes, seed on first load. Easy to remove. |
| Tests and responsiveness? | Skip tests. Use MUI Grid for the cards and a horizontally scrollable table. |

## Suggested time split (60 min)

| Step | Minutes |
|---|---|
| Setup and theme | 10 |
| Types, storage, hook and utils | 10 |
| Table, filters and summary | 20 |
| Form, severity select and toasts | 10 |
| Polish and README | 10 |
