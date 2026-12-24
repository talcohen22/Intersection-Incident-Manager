# Intersection Incident Manager

React + TypeScript + Vite + MUI app for a traffic operator. Data lives in `localStorage` (key `incidents:v1`). See [PLAN.md](PLAN.md) for the design decisions.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

To reset the demo data, run `localStorage.removeItem('incidents:v1')` in the browser console and reload.

Business logic (sorting, filtering, summary, validation) is in `src/utils.ts`, persistence in `src/storage.ts`, state and toasts in `src/useIncidents.ts`. Components in `src/components/` only render.
