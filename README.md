# CareerAnchor AI

CareerAnchor AI is a frontend-focused React application for administering an Edgar Schein Career Anchors assessment, scoring the eight anchors, visualizing results, and exporting a professional counseling report as a PDF.

## Tech Stack

- React with Vite
- Tailwind CSS
- JavaScript
- Chart.js / react-chartjs-2
- jsPDF / jspdf-autotable

## Features

- 24-item Schein Career Anchors questionnaire
- 1-5 Likert response workflow with progress tracking
- Primary and secondary anchor calculation
- Radar chart and complete score breakdown
- Dynamic counseling report with strengths, friction points, work environments, career paths, pivots, and development recommendations
- Downloadable PDF report
- Responsive corporate HR-tech interface

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Use these settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Deploy.

No server, database, authentication, or payment gateway configuration is required.
