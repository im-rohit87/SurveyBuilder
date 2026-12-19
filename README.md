# Survey Campaign Builder

A React + Tailwind CSS survey builder where you can configure multi-step survey questions, branching logic, Thank You screens, and full visual styling while testing everything in a live mobile preview.

## Overview

The app uses a 3-column dashboard layout:
- **Left Sidebar**: Quick navigation for pages in Content mode and style categories in Styling mode.
- **Center Editor**: Forms for managing questions, options, conditional rules, media uploads, and theme settings.
- **Right Preview**: An interactive mobile phone mockup that reflects edits immediately and saves everything to `localStorage`.

## Features

- **Dynamic Survey Pages**: Pick how many questions the survey has (`1–25`). Increasing keeps existing questions intact; decreasing asks for confirmation before removing trailing ones.
- **Question Editor**:
  - Editable title and subtitle/description
  - Radio (single select) or Checkbox (multi select)
  - Add/remove options with unique IDs (minimum 2 options enforced)
  - Optional comments textarea with custom placeholder
  - Conditional logic rules (jump to another question or Thank You page based on the selected option, with default sequential fallback)
  - Custom CTA button text
- **Thank You Page**:
  - Toggle on/off
  - Upload PNG, JPG, JPEG, GIF, or Lottie JSON media (with format & 2 MB size checks)
  - Custom title, subtitle, button text, and redirect options (`No Redirect`, `URL`, `External Website`)
- **Styling Controls**:
  - General appearance (card background, corner radii, display delay, backdrop color & opacity)
  - Typography controls for question title, subtitle, options, comments, buttons, and Thank You page
  - Option list layouts (`Radio`, `Checkbox`, `Filled`, `Alternative` 2-column grid), heights, and spacing
  - Close (cross) button styles, custom icon upload, colors, and sizes
- **Interactive Preview**: Click through questions, go back, trigger conditional logic, test display delay, close via cross button, and reset preview anytime.

## Tech Stack

- React 18 (Hooks & Context API)
- Vite
- Tailwind CSS
- Lucide React (icons)
- `lottie-web` (Lottie JSON playback)
- Vitest + React Testing Library

## Getting Started

```bash
git clone <your-github-repo-url>
cd survey-campaign-builder
npm install
npm run dev
```

### Other Scripts

```bash
npm test      # Run unit & component tests
npm run build # Build production bundle into dist/
npm run preview
```

## Project Structure

```text
survey-campaign-builder/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── App.test.jsx
    ├── index.css
    ├── main.jsx
    ├── setupTests.js
    ├── context/
    │   └── CampaignContext.jsx
    ├── utils/
    │   └── helpers.js
    └── components/
        ├── ContentEditor.jsx
        ├── Footer.jsx
        ├── FormControls.jsx
        ├── Header.jsx
        ├── MobilePreview.jsx
        ├── QuestionCard.jsx
        ├── Sidebar.jsx
        ├── StylePanels.jsx
        └── StylingEditor.jsx
```

## Screenshots

_Add screenshots after deploying:_
- Content Editor & Live Preview
- Styling Editor
- Thank You Page with Media

## Links

- **Live Demo**: `<add-vercel-or-netlify-url>`
- **GitHub Repo**: `<add-github-repo-url>`

## Contact

- **LinkedIn**: `https://www.linkedin.com/in/your-linkedin`
- **GitHub**: `https://github.com/your-github`
- **Email**: `your-email@example.com`
