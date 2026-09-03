# 7-Project Tech Dorm Rope Gallery & 4-Island Experience Design Specification

## 1. Overview
This specification defines the architectural and mathematical integration for:
1. Expanding the 3D Tech Dorm room gallery from 4 projects to 7 projects simultaneously visible across a catenary cable curve in a hand-drawn paper sketch aesthetic.
2. Expanding the Experience / Journey section in `AboutRoom` from 3 floating islands to 4 balanced islands, integrating **Elezon Electric** as **AI Native Software Engineer**.

## 2. 7-Project Tech Dorm Rope Gallery

### 2.1 Project Order & Content Model
The projects are ordered on the rope from left to right as follows:

1. **Business Buddy** (`business-buddy`)
   - **Kicker:** Autonomous Competitor Intelligence
   - **Summary:** An autonomous 24/7 competitor war room for founders that continuously monitors market shifts, pricing changes, and rival moves before you think to ask.
   - **Detail:** Built on Next.js 14 App Router, Supabase Postgres with RLS, Google Gemini API, and Tavily search orchestration. Employs cryptographic signature hashing for signal deduplication and automated Vercel Cron jobs delivering verified tactical briefs via Resend.
   - **Tech Stack:** `['Next.js 14', 'Supabase', 'Gemini API', 'Tavily']`
   - **Accent Color:** `#f5e6ca`
   - **Timeline:** Live product
   - **Proof Href:** `https://businessbuddy.danis.live/`
   - **GitHub Href:** `https://github.com/Danish2op/BusinessBuddy`

2. **CodeBase Onboarding** (`code-onboard`)
   - **Kicker:** Autonomous Repository Intelligence Agent
   - **Summary:** Transforms complex, multi-thousand-line GitHub codebases into senior-developer-level architectural onboarding guides and interactive module maps in seconds.
   - **Detail:** Uses LangGraph to orchestrate a multi-stage DAG analysis pipeline, Tree-sitter for polyglot AST parsing (Python/TS/JS), local ChromaDB with CPU-backed ONNX embeddings (`all-MiniLM-L6-v2`) for private semantic search, and an async FastAPI WebSocket stream feeding a Tailwind dashboard.
   - **Tech Stack:** `['LangGraph', 'FastAPI', 'Tree-sitter', 'ChromaDB']`
   - **Accent Color:** `#d2e8f8`
   - **Timeline:** Live product
   - **Proof Href:** `https://codeonboard.danis.live/`
   - **GitHub Href:** `https://github.com/Danish2op/CodeBaseOnboarding`

3. **ProofLine** (`proofline`)
   - **Kicker:** Human-Agent Action Integrity Gateway
   - **Summary:** A security and action-integrity gateway for AI agents that binds execution strictly to human-approved passports—blocking tool parameter drift from staging to production.
   - **Detail:** Engineered as a high-assurance monorepo featuring deterministic policy engines, cryptographic Action Passport verification hashes, signed Buzz communication event codecs, and Supabase Edge Functions with tamper-evident audit trails and verified sandbox execution.
   - **Tech Stack:** `['Next.js 15', 'TypeScript', 'Supabase', 'Edge Functions']`
   - **Accent Color:** `#dbe5de`
   - **Timeline:** Monorepo MVP
   - **Proof Href:** `https://proofline.danis.live/`
   - **GitHub Href:** `https://github.com/Danish2op/ProofLine`

4. **OmniAgent V2** (`omni-agent-v2`)
   - **Kicker:** Cognitive AI System
   - **Summary:** A cognitive AI system that combines Python, FastAPI, Next.js, PostgreSQL, and Supabase into one product surface.
   - **Detail:** Shipped with orchestration, retrieval, and full-stack delivery designed around dependable product behavior.
   - **Tech Stack:** `['Python', 'FastAPI', 'Next.js', 'PostgreSQL']`
   - **Accent Color:** `#f7e5b2`
   - **Timeline:** Apr 2026
   - **Proof Href:** `https://omniagent.danis.live`
   - **GitHub Href:** `https://github.com/Danish2op/Omni-Assistant`

5. **ForFriendsOnTheGo** (`for-friends-on-the-go`)
   - **Kicker:** Live mobile coordination tool
   - **Summary:** A React Native, Firebase, Tamagui, and Maps API build for friends coordinating plans while moving through the city.
   - **Detail:** Presented as a live product build, it focuses on location-aware coordination, mobile UX, and reliable sync between friends.
   - **Tech Stack:** `['React Native', 'Firebase', 'Tamagui', 'Maps API']`
   - **Accent Color:** `#d6f3d2`
   - **Timeline:** Live product build
   - **Proof Href:** null
   - **GitHub Href:** `https://github.com/Danish2op/For-Friends-On-The-Go`

6. **LetsTalk** (`lets-talk`)
   - **Kicker:** Real-time Chatroom App
   - **Summary:** A real-time chatroom based chat app built as a quick project that uses Streamlit for frontend and Firebase for backend.
   - **Detail:** A lightweight and fast messaging dashboard. Pair a clean Streamlit interface with a real-time database to manage instant communication and multi-user chatrooms.
   - **Tech Stack:** `['Streamlit', 'Firebase', 'Python', 'Realtime DB']`
   - **Accent Color:** `#f7dcd2`
   - **Timeline:** Quick project
   - **Proof Href:** `https://github.com/Danish2op/LetsTalk`
   - **GitHub Href:** `https://github.com/Danish2op/LetsTalk`

7. **DIGI-VI** (`digi-vi`)
   - **Kicker:** Digital Village Intelligence Platform
   - **Summary:** A campus-facing intelligence dashboard for organizing operational data with Django, Python, Google Sheets API, and Plotly.
   - **Detail:** Built to turn spreadsheet-fed records into clear reporting flows and visual analysis for decision-making.
   - **Tech Stack:** `['Django', 'Python', 'Google Sheets API', 'Plotly']`
   - **Accent Color:** `#c7e7ff`
   - **Timeline:** Jan 2024 - Jan 2025
   - **Proof Href:** `https://dv-portal.thapar.edu:8443`
   - **GitHub Href:** null

---

### 2.2 3D Geometry & Spatial Layout
* **Camera Parameters:** Vertical FOV = $60^\circ$, Camera $Z = 1.0$, Gallery Rig $Z = -5.8 \implies \Delta Z = 6.8\text{ units}$.
* **Frustum Width:** $13.96\text{ units}$ at 16:9 aspect ($X \in [-6.98, 6.98]$), $12.56\text{ units}$ at 16:10 laptop aspect ($X \in [-6.28, 6.28]$).
* **Poster Geometry:**
  - Width: $1.48\text{ units}$
  - Height: $2.05\text{ units}$
  - Clothespin mesh width: $0.24\text{ units}$, height: $0.16\text{ units}$
* **Hang Points ($X$-axis):**
  $$X = [-5.4, -3.6, -1.8, 0.0, 1.8, 3.6, 5.4]$$
* **Visual Gutter:** $1.80 - 1.48 = 0.32\text{ units}$ ($21.6\%$ spacing margin between adjacent cards).
* **Total Width:** $-6.14$ to $+6.14 = 12.28\text{ units}$, cleanly within the visible viewport bounds.
* **Catenary Sag Curve (Catmull-Rom):**
  Points:
  - $(-16, 3.5, -6)$
  - $(-8, 2.5, -4.5)$
  - $(0, 1.8, -3)$
  - $(8, 2.5, -4.5)$
  - $(16, 3.5, -6)$
  Calculated sample points along the curve:
  - $X = \pm 5.4 \implies Y \approx 2.25, Z \approx -4.00$
  - $X = \pm 3.6 \implies Y \approx 2.02, Z \approx -3.50$
  - $X = \pm 1.8 \implies Y \approx 1.85, Z \approx -3.15$
  - $X = 0.0 \implies Y \approx 1.80, Z \approx -3.00$

### 2.3 Interaction Model
- **Hover:** Triggers paint reveal material transition on front SVG texture and subtle scale pop ($1.03\times$).
- **Click / Selection:**
  - Card flies to inspection focus target: `(0, 0.45, -1.0)` with rotation $Y = \pi$ (revealing back details, full stack, and interactive GitHub button) and scale $1.85\times$.
  - Secondary tap returns card to original rope hang point.

---

## 3. Experience Wing (4-Island Layout)

### 3.1 Data Model (`aboutRoomModel.ts`)
Add `elezon` to `internshipCards`:
```typescript
export const internshipCards = [
  { id: 'livpal', label: 'LivPal', title: 'Product Manager', xOffset: -5.7, yOffset: -1.0 },
  { id: 'tau', label: 'TelAviv University', title: 'Data Science and SDE Intern\n(Nov 2024 - Nov 2025)', xOffset: -1.9, yOffset: -0.4 },
  { id: 'tfu', label: 'SuperTrading by TFU', title: 'AI Native Intern\n(Jan 2026 - Jul 2026)', xOffset: 1.9, yOffset: -0.4 },
  { id: 'elezon', label: 'Elezon Electric', title: 'AI Native Software Engineer', xOffset: 5.7, yOffset: -1.0 },
];
```

### 3.2 Visual Balancing (`AboutRoom.tsx`)
Render all 4 islands with alternating hand-drawn island textures (`uowyspa` and `freelancewyspa`):
- Island 0 (LivPal): `uowyspa`
- Island 1 (TAU): `freelancewyspa`
- Island 2 (TFU): `uowyspa`
- Island 3 (Elezon): `freelancewyspa`

### 3.3 Route Metadata Updates
Update `InspiredPortfolioRoute.tsx` and `InspiredPortfolioRoute3D.tsx` to include `Elezon Electric` in experience chips and room features.

---

## 4. Verification & Testing Strategy
- Unit tests for `techDormGalleryModel.test.ts` and `techDormGallerySceneModel.test.ts`.
- Run full test suite: `npm test` (all tests passing).
- Run production build: `npm run build` (clean TypeScript compilation and Vite bundle output).
- Launch local development server (`npm run dev` / preview) for visual inspection.
