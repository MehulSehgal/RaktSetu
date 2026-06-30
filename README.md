# 🩸 RaktSetu — Blood Intelligence Portal

> **RaktSetu** (राक्त + सेतु, "blood bridge") is a front-end prototype for a real-time blood bank intelligence platform. It connects hospitals, blood banks, and donors through a single dashboard for inventory tracking, demand forecasting, and emergency response.

This is a **static HTML/CSS/JS prototype** — no backend, no build step. Open it in a browser and it works.

## ✨ Features

- **Login / Register** — role-based entry screens for hospital staff, blood banks, and donors
- **Inventory Dashboard** — live-style table of blood stock by hospital and blood type, with safe / low / critical status indicators
- **Emergency SOS** — broadcast urgent blood requests to nearby blood banks
- **Transfers** — track and request inter-hospital blood unit transfers
- **Demand Forecast** — visual projections of upcoming blood demand
- **Donor Directory** — searchable donor records
- **Heatmap** — interactive map (powered by [Leaflet](https://leafletjs.com/)) of blood availability across regions
- **Impact Dashboard** — animated counters and an SVG chart showing cumulative blood units and lives saved

## 🗂 Project Structure

```
raktsetu/
├── index.html        # Main HTML — page markup for every screen
├── css/
│   └── style.css      # All styling (design tokens, layout, components)
├── js/
│   └── app.js          # App logic — navigation, table rendering, charts, interactions
├── assets/             # Place images, icons, or other static assets here
└── README.md
```

## 🚀 Getting Started

No installation or build tools required.

**Option 1 — just open it**
```bash
git clone https://github.com/<your-username>/raktsetu.git
cd raktsetu
open index.html   # or double-click the file
```

**Option 2 — serve it locally** (recommended, avoids browser file:// restrictions)
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 🛠 Tech Stack

- **HTML5 / CSS3** — semantic markup, CSS custom properties for theming
- **Vanilla JavaScript** — no framework, no dependencies to install
- **[Leaflet.js](https://leafletjs.com/)** (via CDN) — interactive map for the heatmap view
- **[Inter](https://fonts.google.com/specimen/Inter)** (via Google Fonts) — typography

## 📌 Status

This is an early-stage UI prototype intended to demonstrate the product concept and flows. Data shown is mocked/static. There is no backend, authentication, or persistence layer yet.

## 🤝 Contributing

This is a prototype project — issues, suggestions, and pull requests are welcome.

## 📄 License

[MIT](LICENSE)
