# GrowEasy CSV Importer

A responsive Next.js frontend and Express backend for intelligent CSV lead extraction into GrowEasy CRM format.

## Submission Links
- Public hosted application: add your deployed app URL here
- Public GitHub repository: add your public repository URL here

## Features
- Upload CSV using drag & drop or file picker
- Preview CSV rows before import
- Confirm import before sending data to backend
- AI-powered field mapping using OpenAI (fallback heuristics available)
- Responsive preview and result tables with sticky headers
- Batch processing and skipped record handling

## Prerequisites
- Node.js 20 or newer
- npm

## Local Setup
1. Clone the repository and open the project folder.

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

Create a `.env.local` file at the project root. The OpenAI key is optional because the app falls back to heuristic mapping when it is missing.

```env
OPENAI_API_KEY=your_openai_api_key
```

4. Run the development server

```bash
npm run dev
```

5. Open `http://localhost:3000`

## Production
Build and start:

```bash
npm run build
npm start
```

Then open `http://localhost:3000`.

## Test CSV
Use `sample.csv` to quickly test the upload and import flow.

## Docker
Build and run with Docker:

```bash
docker build -t groweasy-csv-importer .
docker run -p 3000:3000 groweasy-csv-importer
```

## Notes
- The backend accepts a CSV upload, parses it, and uses OpenAI to map any valid CSV columns into the required CRM fields.
- If no OpenAI key is configured, the server falls back to a heuristic mapper.
- Records missing both email and mobile are skipped.
