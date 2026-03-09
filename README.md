# Red Flag

Business intelligence that cross-references your data sources to surface the 5 highest-leverage opportunities you're missing. Ranked by severity. Backed by evidence.

## Stack

- **Next.js 15** (App Router)
- **Anthropic Claude API** (claude-sonnet-4-20250514)
- **TypeScript**
- **Vercel** (recommended deployment)

## Run locally

```bash
# 1. Clone and install
git clone <your-repo>
cd red-flag
npm install

# 2. Set up environment
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 3. Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Deploy

That's it. Vercel auto-detects Next.js and handles everything.

## How it works

### Frontend (`app/red-flag-app.tsx`)
Single client component with 4 pages:
- **Home** — Hero, benefits, process, data quality teaser
- **Learn More** — Methodology, scoring framework, data alignment matrix, FAQ
- **Tracking** — Longitudinal dashboard with demo scan-over-scan data
- **Run Analysis** — Intake form → `/api/analyze` → results view

### API (`app/api/analyze/route.ts`)
- Receives brand context + uploaded file contents
- Sends structured prompt to Claude with JSON schema
- Returns 5 ranked flags with scores, actions, evidence, sources, and verbatims
- Falls back to demo data if no API key is set or if the call fails

### Data flow
1. User fills in brand info + uploads CSVs/text files
2. Frontend reads text files client-side, sends content in the POST body
3. API route constructs a detailed prompt with all context
4. Claude analyzes and returns structured JSON
5. Frontend renders the flags with expandable detail cards

## Environment variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `ANTHROPIC_API_KEY` | Yes | — | Your Anthropic API key |
| `ANTHROPIC_MODEL` | No | `claude-sonnet-4-20250514` | Model to use |

## Project structure

```
red-flag/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts      # Claude API endpoint
│   ├── globals.css            # Global styles + animations
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Entry point
│   └── red-flag-app.tsx       # Main client component (all pages)
├── lib/
│   ├── demo-data.ts           # Fallback demo flags
│   └── types.ts               # Shared TypeScript types
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```
