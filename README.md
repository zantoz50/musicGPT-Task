## Stack Used

- Next.js
- TailwindCSS
- Framer Motions (Animations)
- Zustand (State Maangement)
- WebSocket (Backend )

## 🚀 Build & Run

### 1. Install dependencies

````bash
npm install

```bash
npm run dev
````

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🏗️ Architecture Rationale

The project is designed to balance **UI/UX fidelity**, **real‑time synchronization**, and **clean code organization**.  
Key decisions:

### Frontend

- **Next.js (App Router)**  
  Provides a modern React framework with file‑based routing and built‑in optimizations. Ideal for rapid prototyping and production readiness.
- **TailwindCSS**  
  Utility‑first styling ensures consistent design tokens and rapid iteration. Enables responsive layouts with minimal overhead.
- **Framer Motion**  
  Framer Motion handles entrance/exit animations and micro‑interactions.
- **Zustand (state management)**  
  Chosen for its simplicity and composability. A single store keeps Profile Popup and Recent Generations perfectly in sync without prop drilling.

### Backend

- **WebSocket**  
  Lightweight server simulates prompt submission and generation events.
  - REST endpoint: accepts prompt submissions.
  - WebSocket: streams progress, completion, failure, and pagination events.  
    This separation makes the frontend reactive and testable without a heavy backend.

### Real‑Time Sync

- **WebSocket events drive UI state**  
  All transitions (start, progress, complete, fail, pagination) are dispatched to the store.  
  This ensures both Profile Popup and Recent Generations update consistently and smoothly.

### UI/UX Considerations

- **Smooth transitions**: Motion easing curves prevent abrupt jumps.
- **Network Error**: Type *error* in promt box to show the **error block** in the Profile Popup.
- **Invalid Promt**: Type *invalid* in promt box to show the **invalid block** in the Profile Popup.-
- **Pagination**: Skeleton shimmer animation avoids layout shifts during data fetch and containd next and previous (**Custom Hook** has been used *usePaginatedGenerations* ) .
- **Responsiveness**: Grid adapts from single column (mobile) to multi‑column (desktop).

### Why This Architecture?

- **Clarity**: Separation of concerns between UI, state, and server simulation.
- **Scalability**: Components are composable and can be extended for real APIs.
- **Polish**: Animation and interaction logic isolated for fine‑tuning.
- **Maintainability**: Lightweight stack avoids over‑engineering while showcasing best practices.
