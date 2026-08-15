# TrackWise

**A Verified Internship Lifecycle Platform** — built for GHR-InterHack

TrackWise brings transparency and trust to the internship pipeline. Students, mentors, and industry partners work off a single source of truth, with every milestone, attendance record, and skill claim passing through a structured verification workflow instead of relying on self-reported updates.

---

## The Problem

Internship tracking today is fragmented — students self-report progress, mentors have no structured way to validate claims, and industry partners have no reliable signal on candidate readiness. TrackWise closes that gap with a verification-first system that every stakeholder can trust.

## Key Features

- **Four-state verification system** — every milestone, attendance entry, and skill claim moves through `Verified → Pending → In-Review → Flagged`, giving a clear, auditable status at every step.
- **Role-based dashboards** — dedicated views for Students, Mentors, and Industry partners, each scoped to what that role needs to see and act on.
- **AI-powered Skill Gap & Readiness Score** — surfaces skill gaps against target roles and generates a readiness score to guide student development.
- **Milestone tracking** — structured submission and review flow for internship milestones, with mentor approval built in.
- **Attendance tracking** — logged and verifiable attendance records tied to the same verification pipeline.
- **Mentor review tools** — approve, flag, or request revisions on student submissions directly from the mentor dashboard.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Language | TypeScript |
| Deployment | [Vercel](https://vercel.com/) |

> This is currently a **frontend prototype** — all data is mocked to demonstrate the full user flow across roles ahead of backend integration.

## Project Structure

```
GHR-InterHack/
├── frontend/                  # Root directory for Vercel deployment
│   ├── src/
│   │   ├── app/                # Next.js App Router pages
│   │   │   ├── student/        # Student dashboard, milestones, attendance, skill gap
│   │   │   ├── mentor/         # Mentor dashboard, team review, add student
│   │   │   ├── industry/       # Industry dashboard, student profiles
│   │   │   ├── login/          # Auth flow
│   │   │   └── forgot-password/
│   │   ├── components/
│   │   │   ├── shared/          # Sidebar, Topbar, StatCard, StatusBadge, etc.
│   │   │   └── ui/              # shadcn/ui primitives
│   │   ├── lib/
│   │   │   └── mock-data/       # Mock users, milestones, attendance, skill gap data
│   │   └── hooks/
│   ├── public/
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18.18+
- npm

### Installation

```bash
git clone https://github.com/nihar-x/GHR-InterHack.git
cd GHR-InterHack/frontend
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Roles & Access

The prototype ships with mock accounts across all three roles so you can explore each dashboard without a backend:

| Role | What they can do |
|---|---|
| **Student** | Track milestones, log attendance, view skill gap & readiness score |
| **Mentor** | Review and verify student submissions, manage team, add students |
| **Industry** | View verified student profiles and internship progress |

## Roadmap

- [ ] Backend integration (auth, persistence, real verification workflow)
- [ ] Live AI skill gap analysis (currently mocked)
- [ ] Notifications for status changes
- [ ] Export/report generation for industry partners

## Built For

**GHR-InterHack** — an inter-college hackathon hosted by G H Raisoni College.

## License

This project is currently unlicensed / hackathon-scoped. Update this section if you plan to open-source it.
