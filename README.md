# World Walker Frontend

MiniKit-ready frontend for a fitness challenge staking Mini App. The UI applies the Coinbase-inspired design tokens from `DESIGN.md` in a mobile-first World App webview shape.

## Setup

```bash
corepack enable
pnpm install
pnpm dev
```

Create `.env.local` from `.env.example` if you want to point at a local backend.

## Scripts

```bash
pnpm dev
pnpm test
pnpm typecheck
```

## Implemented Scope

- Next.js App Router, TypeScript strict, Tailwind CSS token mapping.
- Mobile-first tab navigation with Home and Me tabs. No footer, sidebar, or hamburger navigation.
- Home, challenge detail, and profile screens.
- Coinbase-style primitives: blue pill CTAs, dark hero/product card pattern, 24px cards, hairlines, mono number display.
- Explicit financial risk display for stake amount, potential return, and failure loss.
- React Query for API-facing flows and Zustand for wallet/World ID/session state.
- Stubbed MiniKit wallet/stake/claim interfaces.
- Stubbed World ID verification interface.
- Mock HealthKit/Health Connect provider plus flagged manual-entry provider.
- Mock contract read layer aligned with challenge and participation UI states.
- Focused Vitest + React Testing Library coverage for challenge detail CTA branches.

## Not Implemented Yet

- Real HealthKit / Android Health Connect bridge.
- Real World ID / IDKit verification and backend session exchange.
- Real MiniKit transaction calls for USDC approve, join, and claim.
- Real viem World Chain contract reads.
- Anti-fraud layer 2 / layer 3 behavior beyond source metadata stubs.
- End-to-end tests.

## Backend API Contract

The frontend client is prepared for:

- `POST /api/steps`
- `GET /api/challenges/:challengeId/resolution`
- `GET /health`

Local development falls back to deterministic mock responses when the backend is not running.
