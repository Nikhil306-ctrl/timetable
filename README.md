# KLE Timetable

A lightweight mobile-friendly weekly timetable for the fourth-semester B.E. CSE schedule at KLE Tech. Built with HTML, CSS and vanilla JavaScript; no database or framework is needed.

## Features

- Switch between weekdays, showing lectures, labs and breaks.
- Highlight the current class based on local browser time.
- Place the NOW indicator at the current or upcoming slot, or below the timetable after the final class.

## Run

Open `index.html` directly in your browser. This is a static app, so no installation or server is required. The included class schedule is a historical semester timetable, not an official live college schedule.

## Testing

With Node.js 18 or later, run:

```bash
node --test tests/timetable.test.mjs
```

Six regression checks cover an afternoon lab, before-class time, end of day, breaks, browsing another day and Sunday. The tests execute the actual inline script with deterministic dates and a lightweight document stub.

## Known limitations

- The schedule is maintained in the `TT` object in `index.html`; updating semester entries requires editing the data.
- The browser's local time zone determines the highlighted class. The app does not fetch changes from a college portal.

A small practical web project by Nikhil Vijapur.
