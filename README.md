# VeloLocalize

**Agentic video transcreation engine for Adobe Express.**
One source asset. Forty-seven culturally-native variants. Zero manual frame editing.

Built on [Adobe UXP](https://developer.adobe.com/express/) · Orchestrates [Firefly Services](https://developer.adobe.com/firefly-services/) REST APIs · TypeScript · Bolt Express

---

## The Problem

### The Localization Wall

Enterprise video localization is a $10B bottleneck. The current pipeline looks like this:

```
Source Video → Manual Transcription → Human Translation → Voiceover Recording
→ Manual Text Compositing → QA per Region → Delivery
```

Each region requires 3–6 weeks of studio time. A 30-second product spot targeting 20 markets generates **400+ hours** of manual production work. The cost scales linearly. The quality doesn't.

Subtitles are not localization. Dubbing is not transcreation. The industry treats localization as a post-production afterthought — a cost center bolted onto the end of the creative pipeline.

VeloLocalize treats it as an **orchestration problem**.

---

## What This Does

VeloLocalize performs **Visual Transcreation** — the programmatic replacement of culturally-bound visual and audio elements within video assets.

This is not subtitle injection. The engine:

- **Replaces in-scene text** (signage, packaging, UI overlays) using Generative Fill, preserving perspective, lighting, and material properties.
- **Re-articulates lip movements** to match target-language phonemes via the Lip-Sync API.
- **Translates contextually**, not literally — resolving idioms, cultural metaphors, and regulatory constraints per locale.

The output is a set of variants that appear **natively produced** in each target market.

---

## Architecture

```
┌──────────────────────────────────────────────────────┐
│                  Adobe Express (UXP)                 │
│  ┌────────────────────────────────────────────────┐  │
│  │           VeloLocalize Add-on Panel            │  │
│  │     Bolt Express (Vite + TypeScript + Sass)    │  │
│  └──────────────────┬─────────────────────────────┘  │
│                     │                                │
│          ┌──────────▼──────────┐                     │
│          │  Orchestration Agent │                     │
│          │  (State Machine)     │                     │
│          └──────────┬──────────┘                     │
│                     │                                │
└─────────────────────┼────────────────────────────────┘
                      │ REST
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   ┌─────────┐  ┌──────────┐  ┌──────────────┐
   │Translate │  │ Lip-Sync │  │Generative    │
   │  API     │  │   API    │  │Fill v3 API   │
   └─────────┘  └──────────┘  └──────────────┘
        Adobe Firefly Services
```

The add-on runs inside Adobe Express via the Unified Extensibility Platform (UXP). The orchestration agent manages the transcreation pipeline as an asynchronous state machine — each Firefly API call is dispatched independently and reconciled on completion.

---

## The Agentic Workflow

### 1. Semantic Analysis

The agent ingests the source video and decomposes it into discrete meaning units:

| Unit Type        | Extraction Method             | Output                          |
|------------------|-------------------------------|---------------------------------|
| Spoken content   | Audio transcription (Whisper) | Timestamped transcript          |
| On-screen text   | OCR + spatial mapping         | Bounding boxes + text content   |
| Visual context   | Frame-level scene analysis    | Scene graph per keyframe        |
| Temporal markers | Shot boundary detection       | Segment index with timestamps   |

The result is a **semantic graph** — a structured representation of every translatable surface in the asset.

### 2. Contextual Mapping

Translation is not sufficient. The agent performs contextual remapping across target locales:

- **Idiom resolution** — Source-language figures of speech are mapped to culturally equivalent expressions, not literal translations.
- **Register alignment** — Formality levels are adjusted per locale (e.g., Japanese keigo hierarchy, German Sie/du distinction).
- **Regulatory filtering** — Region-specific content restrictions (advertising standards, labeling requirements) are applied before generation.
- **Spatial reflow** — Text length variance across languages (German averages 30% longer than English) is accounted for in layout constraints passed to Generative Fill.

Each locale produces an independent **adaptation manifest** consumed by the orchestration layer.

### 3. Firefly Orchestration

The agent dispatches asynchronous REST calls to three Adobe Firefly Services endpoints:

| Service              | Endpoint                             | Function                                             |
|----------------------|--------------------------------------|------------------------------------------------------|
| Translate API        | `POST /v1/translate`                 | Context-aware neural translation with locale metadata |
| Lip-Sync API         | `POST /v1/lip-sync`                  | Phoneme-mapped facial re-articulation                |
| Generative Fill v3   | `POST /v3/generative-fill`           | In-scene text and asset replacement with inpainting  |

Execution is parallelized per locale. Each API call receives the adaptation manifest as input and returns a modified asset segment. The agent reconciles all segments into the final variant.

```
Source Asset
    │
    ├── Locale: ja-JP
    │     ├─► Translate API   → translated transcript
    │     ├─► Lip-Sync API    → re-articulated audio + video
    │     └─► Gen Fill v3     → replaced on-screen text
    │     └─► Reconcile       → ja-JP variant
    │
    ├── Locale: de-DE
    │     ├─► Translate API   → ...
    │     ├─► Lip-Sync API    → ...
    │     └─► Gen Fill v3     → ...
    │     └─► Reconcile       → de-DE variant
    │
    └── ... (n locales, parallel execution)
```

---

## Technical Stack

| Layer              | Technology                                      |
|--------------------|------------------------------------------------|
| Runtime            | Adobe UXP (Unified Extensibility Platform)      |
| Framework          | Bolt Express (Vite + TypeScript + Sass)          |
| Orchestration      | Custom state machine (TypeScript)               |
| Translation        | Firefly Translate API                           |
| Lip Sync           | Firefly Lip-Sync API                            |
| Visual Generation  | Firefly Generative Fill v3 API                  |
| Auth               | Adobe IMS OAuth 2.0 (3-legged)                  |
| Build              | Vite 6.x                                        |

---

## Developer Setup

### Prerequisites

- Node.js ≥ 20.x
- Adobe Express developer account
- Firefly Services API credentials ([developer console](https://developer.adobe.com/console))

### Installation

```bash
git clone https://github.com/velolocalize/velolocalize.git
cd velolocalize
npm install
```

### Configuration

Create a `.env` file in the project root:

```env
ADOBE_CLIENT_ID=<your-client-id>
ADOBE_CLIENT_SECRET=<your-client-secret>
FIREFLY_API_KEY=<your-firefly-api-key>
FIREFLY_BASE_URL=https://firefly-api.adobe.io
```

### Adobe Express Developer MCP Server

VeloLocalize uses the Adobe Express Developer MCP Server for local add-on development. Configure it in your project:

```bash
# Install the Adobe Express MCP CLI
npm install -g @adobe/express-mcp-server

# Initialize the MCP server configuration
npx express-mcp init

# Start the MCP development server
npx express-mcp start
```

The MCP server proxies UXP API calls to your local development environment and handles credential exchange with Adobe IMS.

### Development

```bash
# Start the development server (Vite + UXP hot reload)
npm run dev

# Type-check without emitting
npm run typecheck

# Build for production
npm run build

# Run linting
npm run lint
```

### Loading in Adobe Express

1. Open [Adobe Express](https://express.adobe.com) (Developer Mode enabled).
2. Navigate to **Add-ons → In Development**.
3. Point to your local development server URL.

---

## Project Structure

```
velolocalize/
├── src/
│   ├── agent/                # Orchestration state machine
│   │   ├── pipeline.ts       # Main pipeline controller
│   │   ├── semantic.ts       # Semantic analysis module
│   │   ├── mapping.ts        # Contextual mapping engine
│   │   └── reconciler.ts     # Variant reconciliation
│   ├── api/
│   │   ├── firefly.ts        # Firefly Services client
│   │   ├── translate.ts      # Translate API wrapper
│   │   ├── lipsync.ts        # Lip-Sync API wrapper
│   │   └── genfill.ts        # Generative Fill v3 wrapper
│   ├── panel/                # UXP add-on UI (Sass + TypeScript)
│   ├── types/                # Shared type definitions
│   └── index.ts              # Entry point
├── manifest.json             # UXP add-on manifest
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## Roadmap — 2026

| Priority | Initiative                              | Status       |
|----------|-----------------------------------------|-------------|
| P0       | Firefly Custom Model Integration        | In progress  |
| P0       | Brand-voice alignment per org           | Scoping      |
| P1       | Batch processing (100+ assets/run)      | Planned      |
| P1       | Audit trail + diff view per variant     | Planned      |
| P2       | On-prem deployment for regulated industries | Research  |
| P2       | Real-time preview in Express canvas     | Research     |

**Firefly Custom Model Integration** is the 2026 priority. This enables organizations to train locale-specific generation models that enforce brand guidelines — typography, color systems, and tone of voice — across all generated variants. The goal is zero post-generation QA for brand compliance.

---

## License

Apache 2.0. See [LICENSE](./LICENSE).

---

<sub>VeloLocalize is built for the Adobe Express ecosystem. Adobe, Adobe Express, and Firefly are trademarks of Adobe Inc.</sub>
