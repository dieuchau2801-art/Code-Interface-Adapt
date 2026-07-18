---
name: LectAI Project Structure
description: Key architecture decisions, file locations, and gotchas for the LectAI career counseling app
---

## What it is
Vietnamese AI career counseling app. Landing page + 8-step CiCi chat interview → deterministic analysis → 3-group career report + feedback.

## Critical rules
- Education enum is exactly 4 values: `thpt | trung_cap_cao_dang | dai_hoc | sau_dai_hoc` (not 6)
- Salary range: 1–500 million VND (not 5–50)
- Skills: no max limit (removed MAX=5 constraint)
- CiCi uses "mình" (not "Tôi") throughout all text

## Key file locations
- Frontend pages: `artifacts/lectai/src/pages/landing.tsx`, `results.tsx`
- Chat interview: `artifacts/lectai/src/ChatInterview.tsx`
- Analysis pipeline: `artifacts/api-server/src/lib/analysis/` (benchmark-data, scoring-rubric, career-matcher, advice-generator, pipeline)
- DB schema: `lib/db/src/schema/index.ts` (feedbackTable + userCounterTable)
- Routes: `artifacts/api-server/src/routes/` (analysis, feedback, stats, health)
- Public assets: `artifacts/lectai/public/logo.jpg`, `cici-avatar.jpg`

## DB tables
- `feedback`: id, user_name (nullable), rating (1–5), feedback (nullable), created_at
- `user_counter`: id=1 single row, total integer (increment per analysis, no PII)

## API endpoints
- POST /api/analysis/analyze — run pipeline, increment counter
- POST /api/feedback — save rating+comment
- GET /api/stats — { totalUsers, avgRating, totalReviews }

**Why:**
- Counter pattern avoids storing any personal data while tracking usage
- Stats computed live from DB (no caching) per requirement

## After openapi.yaml changes
Always run: `pnpm --filter @workspace/api-spec run codegen` then `pnpm run typecheck:libs`
Do NOT hand-edit lib/api-zod or lib/api-client-react.
