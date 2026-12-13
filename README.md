# Module 6 Week 3 Day 2 Homework — React Router URL Parameters (`router-params`)

A React Router v5 application (`router-params`) demonstrating URL parameter capture using `<Link>`, `<Switch>`, `<Route path="/:id">`, and the `useParams()` hook when clicking TV streaming app icons (`Netflix`, `HBO Max`, `Hulu`, `Prime Video`).

## Project Structure

```text
m6-w3-d2-homework/
├── .gitignore
├── README.md
├── router-params/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.css
│       ├── App.js
│       └── index.js
└── screenshots/
    ├── 01_terminal_npm_start.png
    ├── 02_vscode_app_js_part1.png
    ├── 03_vscode_app_js_part2.png
    ├── 04_vscode_app_js_part3.png
    ├── 05_vscode_app_css.png
    ├── 06_vscode_package_json.png
    ├── 07_browser_netflix_selected.png
    ├── 08_browser_hulu_selected.png
    ├── 09_browser_hbomax_selected.png
    └── 10_browser_prime_selected.png
```

## How It Works

1. Each streaming app logo in `TV_APPS` is wrapped inside a React Router `<Link to={`/${id}`}>` pointing to `/netflix`, `/hbomax`, `/hulu`, or `/prime`.
2. `<Switch>` renders `<Route path="/:id" children={<Child />} />` when an app icon is clicked.
3. Inside `Child()`, `let { id } = useParams();` reads the `:id` route parameter from the URL and displays `You Selected: {id}` styled via `App.css` (`text-transform: capitalize` and bold navy accent `rgb(28, 59, 85)`).

## Getting Started

```bash
cd router-params
npm install
npm start
```

Open `http://localhost:3000` in your browser and click any TV app logo to update the displayed selection via URL parameters.

## Screenshots

### Terminal Setup & Dev Server

![Terminal npm install and npm start](screenshots/01_terminal_npm_start.png)

### Source Code & Styling (VS Code)

| File / Section | Screenshot |
| --- | --- |
| `src/App.js` (Imports & `TV_APPS` config part 1) | ![App.js Part 1](screenshots/02_vscode_app_js_part1.png) |
| `src/App.js` (`TV_APPS` part 2 & `App` router component) | ![App.js Part 2](screenshots/03_vscode_app_js_part2.png) |
| `src/App.js` (`<Switch>`, `<Route path="/:id">`, and `Child()` with `useParams`) | ![App.js Part 3](screenshots/04_vscode_app_js_part3.png) |
| `src/App.css` (`CustomStyles.css` layout & capitalization styling) | ![App.css](screenshots/05_vscode_app_css.png) |
| `package.json` (`bootstrap`, `react`, `react-router-dom`) | ![package.json](screenshots/06_vscode_package_json.png) |

### Browser Output

| Route | Selected App | Screenshot |
| --- | --- | --- |
| `/netflix` | `Netflix` | ![Netflix Selected](screenshots/07_browser_netflix_selected.png) |
| `/hulu` | `Hulu` | ![Hulu Selected](screenshots/08_browser_hulu_selected.png) |
| `/hbomax` | `Hbomax` | ![HBO Max Selected](screenshots/09_browser_hbomax_selected.png) |
| `/prime` | `Prime` | ![Prime Video Selected](screenshots/10_browser_prime_selected.png) |
