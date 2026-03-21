# Car Industry Dashboard — Task Checklist

## Phase 1: Planning
- [/] Define product requirements (PM perspective)
- [/] Define data architecture & API sources
- [/] Design UX/UI structure (sections, charts, toggles)
- [/] Write implementation plan for user review

## Phase 2: Project Setup
- [ ] Initialize Vite + React project in /home/josef/Projects/Neocortex
- [ ] Install dependencies (recharts, axios, react-router, etc.)
- [ ] Configure environment variables / GitHub Models API key handling
- [ ] Set up light/dark mode toggle infrastructure

## Phase 3: Data Layer
- [ ] Define data fetching strategy (REST APIs, static fallback datasets)
- [ ] Implement GitHub Models (gpt-4o-mini) LLM integration service
- [ ] Build data fetching hooks per data domain (brands, sales, subsystems, etc.)
- [ ] Implement error state display for failed API calls

## Phase 4: UI Components
- [ ] Layout shell (sidebar/topbar, region toggle, theme toggle)
- [ ] KPI summary cards
- [ ] Time-series chart components with forecasting
- [ ] Brand market share chart
- [ ] Subsystem technology distribution chart
- [ ] Business/manufacturer chart
- [ ] PM Summary section (LLM-generated)
- [ ] Business Analyst Summary section (LLM-generated)

## Phase 5: Pages / Sections
- [ ] Global / Israel / Palestinian Authority toggle routing
- [ ] Overview dashboard page
- [ ] Brands & Manufacturers section
- [ ] Subsystems & Technologies section
- [ ] Business & Distribution section
- [ ] PM Summary section
- [ ] BA Summary section

## Phase 6: Verification
- [ ] Test all API calls and error state rendering
- [ ] Test LLM integration (PM + BA summaries)
- [ ] Test region toggle
- [ ] Test light/dark mode
- [ ] Visual polish and responsive layout check
