# Kinlo — The Halcyon, Bristol · Dashboard Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/kinlo-dashboard-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable HTML/CSS/JavaScript reconstruction of the uploaded **5-second** screen recording (720 × 1280, 30 fps).

## Run
1. Extract `kinlo-dashboard-animation.zip`.
2. Open `index.html` in a modern browser.
3. Use the left navigation to switch between Dashboard, Finance, Cards and Calendar.
4. Click the moon/sun control for the circular theme transition.
5. Try the finance actions, card freeze controls, calendar month navigation and New buttons.

No npm install, build tools, backend or API key required.

Optional:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Source-derived observations

The video is titled **Dashboard Animation** and shows a web app branded **Kinlo**, workspace **The Halcyon · Bristol**.

### Dashboard screen
- Greeting: “Good morning, Ines”
- Monday 26 October · 8 shows tonight, 535 seats sold · 8 things need you.
- Takings: **£1,065,043**, with a 12-month stacked column chart and trend line.
- In the bank: **£156,009.32**, including operating, reserve, payroll and VAT accounts.
- Other visible cards: Tonight, The house, Licence renewal.
- Sidebar groups: Office, Money, Team, Support.

### Finance screen
- Finance summary: **£156,009 across 4 accounts**; 12 card payments to file; 1 card frozen.
- Tabs: Cash flow, Transactions, Cards, Budgets.
- Money in: **£166,360**; Money out: **£109,278**; Net: **£57,082**; Runway: **2.2 months**.
- In and out chart with a line and dotted comparison line.

### Cards screen
Three Halcyon cards are visible:
- Finance · ending 3109 · Ines Okafor-Hale
- Bar stock · ending 7744 · Ravi Menon
- Projection · ending 5520 · Dev Patel
Each card has spending totals, transaction lines and Freeze / Limit controls.

### Calendar screen
- October 2026, month grid.
- Today agenda with Weekly programming meeting and Bank call — overdraft.
- Away: Niamh Gallagher.
- On screen tonight: The Salt Orchard, Small Hours and Glasswing.
- Month and Agenda tabs are visible.

## Readable code transcribed from `src/App.tsx`

The screen's code preview is readable enough to transcribe. Line wrapping and indentation are normalized; the displayed identifiers, comments and values are retained. A few low-resolution details may be uncertain.

```ts
export function setTheme(p: ThemePref, from?: HTMLElement) {
  const d = document.documentElement;
  const apply = () => { d.dataset.theme = resolve(p); commit(); };
  const vt = document.startViewTransition;
  if (!vt || reduced()) return apply();
  // a fast circular wipe from the button that asked
  const r = from?.getBoundingClientRect();
  const x = r ? r.left + r.width / 2 : innerWidth - 40;
  const y = r ? r.top + r.height / 2 : 40;
  const R = Math.hypot(Math.max(x, innerWidth - x),
                       Math.max(y, innerHeight - y));
  vt.call(document, apply).ready.then(() => animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`,
                 `circle(${R}px at ${x}px ${y}px)`] },
    { duration: 450, pseudoElement: '::view-transition-new(root)' }
  ));
}
```

The implementation below uses the native View Transition API and a circular clip-path reveal for the theme toggle. The original preview references helper functions (`resolve`, `commit`, `reduced`, `animate`) whose complete definitions are not visible; this project supplies equivalent local behavior.

## Included interactions
- Dashboard / Finance / Cards / Calendar page navigation.
- Collapsible sidebar.
- Circular theme transition from the theme button.
- Takings stacked bar chart and finance cash-flow chart.
- Finance tabs and chart range controls.
- New invoice and Move money dialogs with demo validation.
- Company card Freeze / Limit actions.
- Calendar month navigation, Today button, day selection and add-event dialog.
- Search input feedback and notification panel.
- Responsive layout for tablet and mobile.

## Files
- `index.html` — app shell, sidebar, dashboard, finance, cards and calendar screens.
- `styles.css` — pastel teal/peach UI, cards, charts, transitions and responsive styling.
- `app.js` — navigation, SVG charts, theme transition, calendar, modals and interactions.
- `README.md` — video observations, source snippet and run instructions.

## Limitations
This is a frontend-only demo reconstruction, not the original Kinlo source repository. Financial figures, card activity, staff, events and dates are illustrative values transcribed or approximated from the recording. There is no bank connection, card processor, invoice service, authentication, payroll integration or persistent database. Theme switching uses the browser's View Transition API where supported; older browsers fall back to an immediate theme change.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
