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
- **Sorting:** resolved incidents go last. Among the rest, sort by severity rank (critical first), then oldest `reportedAt` first. The longest-waiting incident is the most urgent.

## 2. Components and file structure

```
src/
  main.tsx             # ThemeProvider + CssBaseline
  theme.ts             # custom MUI theme (palette, severity colors, typography, shape)
  types.ts             # Incident, Severity, Status, label and color maps
  storage.ts           # load() / save() with try/catch and validation
  useIncidents.ts      # state hook: incidents, addIncident, advanceStatus, synced to storage
  utils.ts             # sortIncidents, filterIncidents, computeSummary, timeAgo
  App.tsx              # layout, owns filter state
  components/
    SummaryBar.tsx     # KPI cards
    FilterBar.tsx      # status + severity selects, plus a "clear" button
    IncidentTable.tsx  # MUI Table, severity-colored left border, empty state
    StatusButton.tsx   # chip plus "advance" button (Open -> In Progress -> Resolved)
    IncidentForm.tsx   # Dialog opened by a "Report incident" button
```

- **State:** a single `useIncidents` hook with `useState`, plus a `useEffect` that saves on change. No Redux or context.
- **Summary cards:**
  - Active (not resolved) count.
  - Critical active count, in red.
  - Open vs. in progress vs. resolved.
  - Oldest unhandled incident, e.g. "waiting 42m".
- **Severity colors:** defined once in the theme (critical = red, high = orange, medium = yellow, low = blue/grey). Use them in chips and on the row border.

## 3. Edge cases

- **Storage:** empty, corrupt, or unparsable localStorage falls back to seed or `[]` without crashing. Wrap `save` in try/catch for quota or private-mode errors.
- **Form:** trim the intersection and reject blank input. Cap lengths. Default severity to medium.
- **Status:** transitions only go forward, one step at a time. Resolved has no action button and shows a disabled "Resolved" label.
- **Filters:** a filter combination with no matches shows an empty state with a "Clear filters" action. Summary counts ignore the filters (they show the whole situation).
- **Time:** relative times ("5m ago") go stale, so re-render every 60 seconds with a small interval. Show the absolute time in a tooltip.
- **Multiple tabs:** optionally listen to the `storage` event. Low priority.
- **Sorting:** stable, recomputed on each render. Updating a status re-sorts the row, which is expected.

## 4. Ambiguities and suggested assumptions

| Question | Assumption |
|---|---|
| Is the intersection free text or a fixed list? | Free text with `Autocomplete` (`freeSolo`) suggesting previously used intersections. Simple, and avoids inventing a city dataset. |
| Can an incident go back from Resolved to Open? | No. The spec says forward only, and "reopen" is out of scope. |
| Should resolved incidents be hidden by default? | No. Show them, sorted last, with a dimmed row. The operator can filter them out with the status filter. |
| Are filters single-select or multi-select? | Single-select with an "All" option. Simpler, and meets the spec. |
| What is "urgent"? | Severity first, then age. Severity ranks above status for non-resolved items. |
| Is `reportedAt` user-editable? | No, it is set to now automatically. |
| Is Edit (beyond status) needed? | No. "Update" means status only. |
| Is there seed or demo data? | Yes, seed on first load. Easy to remove. |
| Tests and responsiveness? | Skip tests. Use MUI Grid for the cards and a horizontally scrollable table. |

## Suggested time split (60 min)

| Step | Minutes |
|---|---|
| Setup and theme | 10 |
| Types, storage, hook and utils | 10 |
| Table, filters and summary | 20 |
| Form | 10 |
| Polish and README | 10 |
