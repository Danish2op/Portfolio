# 7-Project Tech Dorm & 4-Island Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand Tech Dorm gallery from 4 to 7 projects simultaneously visible across a catenary cable curve in 3D, and add Elezon Electric (AI Native Software Engineer) as the 4th balanced island in the Experience section.

**Architecture:** Update TypeScript data models and SVG texture generators in `techDormGalleryModel.ts` with 7 projects; calculate 7 balanced hang points along the Catmull-Rom sag curve in `techDormGallerySceneModel.ts` and `TechDormGalleryRoom.tsx`; expand `internshipCards` in `aboutRoomModel.ts` with symmetrical V-formation coordinates; integrate cards into `AboutRoom.tsx` and sync route metadata.

**Tech Stack:** React 19, Three.js, React Three Fiber, GSAP, TypeScript, Vite, Vitest.

## Global Constraints
- Hand-drawn paper/sketch aesthetic must be preserved.
- All 7 projects must be simultaneously visible in the 3D room without overlapping.
- Exact project order on the rope: 1. Business Buddy, 2. CodeBase Onboarding, 3. ProofLine, 4. OmniAgent, 5. ForFriendsOnTheGo, 6. LetsTalk, 7. Digi Vi.
- New experience card: Elezon Electric, Role: AI Native Software Engineer.
- Do not touch or read `resume-service/`.
- Local verification before deployment.

---

### Task 1: Update Tech Dorm Project Model & Tests

**Files:**
- Modify: `src/features/site/techDormGalleryModel.ts`
- Modify: `src/features/site/techDormGalleryModel.test.ts`

**Interfaces:**
- Consumes: `TechDormPosterId`, `TechDormGalleryPoster`, `techDormGalleryPosters`
- Produces: 7 posters in order `['business-buddy', 'code-onboard', 'proofline', 'omni-agent-v2', 'for-friends-on-the-go', 'lets-talk', 'digi-vi']`

- [ ] **Step 1: Write the updated model test**
Update `techDormGalleryModel.test.ts` to assert all 7 posters exist in the exact required order, with appropriate fields (`id`, `title`, `kicker`, `summary`, `detail`, `techStack`, `accent`, `proofHref`, `githubHref`).

- [ ] **Step 2: Run tests and verify failure**
Run `npx vitest run src/features/site/techDormGalleryModel.test.ts` and confirm failure on missing poster IDs.

- [ ] **Step 3: Update `techDormGalleryModel.ts`**
Add `'business-buddy'`, `'code-onboard'`, and `'proofline'` to `TechDormPosterId`.
Define all 7 projects with rich layman + technical descriptions, tech stacks, accent colors, and live/GitHub links.
Tune SVG typography font size and line wrapping if needed.

- [ ] **Step 4: Run tests and verify pass**
Run `npx vitest run src/features/site/techDormGalleryModel.test.ts` and confirm all tests pass.

- [ ] **Step 5: Commit**
`git add src/features/site/techDormGalleryModel.ts src/features/site/techDormGalleryModel.test.ts; git commit -m "feat: add 3 new projects and update poster model to 7 projects"`

---

### Task 2: Update 3D Cable Curve & 7 Hang Points

**Files:**
- Modify: `src/features/site/techDormGallerySceneModel.ts`
- Modify: `src/features/site/techDormGallerySceneModel.test.ts`
- Modify: `src/features/site/TechDormGalleryRoom.tsx`

**Interfaces:**
- Consumes: `techDormGallerySceneModel.poster`
- Produces: 7 hang points `posterHangPoints` along the Catmull-Rom sag curve, sized `args={[1.48, 2.05]}`, clothespin width `0.24`.

- [ ] **Step 1: Update scene model tests**
Update `techDormGallerySceneModel.test.ts` to test 7 hang positions with visual gutter and width bounds.

- [ ] **Step 2: Run scene model test and verify failure**
Run `npx vitest run src/features/site/techDormGallerySceneModel.test.ts`.

- [ ] **Step 3: Update `techDormGallerySceneModel.ts` and `TechDormGalleryRoom.tsx`**
Set 7 poster coordinates: $X \in [-5.4, -3.6, -1.8, 0.0, 1.8, 3.6, 5.4]$.
Set poster dimensions to width: 1.48, height: 2.05.
In `TechDormGalleryRoom.tsx`, generate curve points for all 7 X coordinates: `[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map(x => getCurvePointAtX(sharedCableCurve, x))`.
Adjust clothespin size to `[0.24, 0.16]`.

- [ ] **Step 4: Run tests and verify pass**
Run `npx vitest run src/features/site/techDormGallerySceneModel.test.ts`.

- [ ] **Step 5: Commit**
`git add src/features/site/techDormGallerySceneModel.ts src/features/site/techDormGallerySceneModel.test.ts src/features/site/TechDormGalleryRoom.tsx; git commit -m "feat: configure 7-poster 3D rope curve layout"`

---

### Task 3: Experience Wing 4-Island Layout & Route Metadata

**Files:**
- Modify: `src/features/site/aboutRoomModel.ts`
- Modify: `src/features/site/AboutRoom.tsx`
- Modify: `src/features/site/InspiredPortfolioRoute.tsx`
- Modify: `src/features/site/InspiredPortfolioRoute3D.tsx`

**Interfaces:**
- Consumes: `internshipCards` in `aboutRoomModel.ts`
- Produces: 4 floating islands (LivPal, TAU, TFU, Elezon Electric) with balanced coordinates.

- [ ] **Step 1: Update `aboutRoomModel.ts`**
Add Elezon Electric to `internshipCards`:
```typescript
export const internshipCards = [
  { id: 'livpal', label: 'LivPal', title: 'Product Manager', xOffset: -5.7, yOffset: -1.0 },
  { id: 'tau', label: 'TelAviv University', title: 'Data Science and SDE Intern\n(Nov 2024 - Nov 2025)', xOffset: -1.9, yOffset: -0.4 },
  { id: 'tfu', label: 'SuperTrading by TFU', title: 'AI Native Intern\n(Jan 2026 - Jul 2026)', xOffset: 1.9, yOffset: -0.4 },
  { id: 'elezon', label: 'Elezon Electric', title: 'AI Native Software Engineer', xOffset: 5.7, yOffset: -1.0 },
];
```

- [ ] **Step 2: Update `AboutRoom.tsx`**
Render 4 `InternshipIsland` components mapped over `internshipCards` with alternating hand-drawn island textures (`uowyspa` and `freelancewyspa`).

- [ ] **Step 3: Update `InspiredPortfolioRoute.tsx` and `InspiredPortfolioRoute3D.tsx`**
Add Elezon Electric to experience chips and features.

- [ ] **Step 4: Commit**
`git add src/features/site/aboutRoomModel.ts src/features/site/AboutRoom.tsx src/features/site/InspiredPortfolioRoute.tsx src/features/site/InspiredPortfolioRoute3D.tsx; git commit -m "feat: add Elezon Electric 4th experience card"`

---

### Task 4: Full Suite Test & Build Verification

**Files:**
- All touched files

- [ ] **Step 1: Run complete Vitest suite**
`npm test`

- [ ] **Step 2: Run production TypeScript & Vite build**
`npm run build`

- [ ] **Step 3: Commit any final cleanup**
`git commit -m "chore: verify test suite and production build"`

---

### Task 5: Launch Local Server for Visual Verification

**Files:**
- N/A

- [ ] **Step 1: Start dev server**
Run `npm run dev` in the background.

- [ ] **Step 2: Capture screenshots / inspect locally**
Verify:
1. All 7 posters are visible simultaneously on the rope in Tech Dorm.
2. Clicking/tapping any poster pulls it forward and flips to back details.
3. All 4 experience cards are balanced in About Room Journey segment.
4. Prompt user for visual sign-off.
