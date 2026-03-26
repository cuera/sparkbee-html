# SPARKBEE CLASSROOM BUNDLE — CLAUDE CODE BUILD PROMPT

## Context
I'm building a desktop web app for "Sparkbee Classroom Bundle" — an Arduino-based STEM robotics education platform. I have existing JSX/HTML files with all 6 activity data and worksheet content already built. Now I need to rebuild this as a proper Next.js app with premium UI, using Google Stitch designs as the visual reference.

## What I Have
- `sparkbee_classroom_bundle.jsx` — React component with all 6 activities data + complete worksheet rendering
- `sparkbee_classroom_bundle.html` — Standalone HTML version
- Google Stitch project with 6 screen designs (connected via Stitch MCP)

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Load from Google Fonts — use "Plus Jakarta Sans" for body, "Space Grotesk" for headings
- **Icons**: Lucide React
- **Code highlighting**: Prism.js or highlight.js (for Arduino code blocks)
- **State**: React Context for student/teacher mode toggle + localStorage for progress
- **Print**: CSS @media print rules

## Architecture

```
sparkbee-app/
├── app/
│   ├── layout.tsx          # Root layout with fonts, global providers
│   ├── page.tsx            # Dashboard with activity grid
│   ├── activity/
│   │   └── [id]/
│   │       └── page.tsx    # Dynamic activity worksheet page
│   └── progress/
│       └── page.tsx        # Teacher progress dashboard
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Top nav with logo, mode toggle, print
│   │   ├── Sidebar.tsx     # Section nav for worksheet pages
│   │   └── Footer.tsx      # Sparkbee copyright
│   ├── dashboard/
│   │   ├── ActivityCard.tsx # Individual activity card
│   │   └── ProgressArc.tsx # Horizontal progression diagram
│   ├── worksheet/
│   │   ├── StudentInfo.tsx  # Fillable student info form
│   │   ├── LearningOutcomes.tsx
│   │   ├── RealWorldContext.tsx
│   │   ├── Vocabulary.tsx
│   │   ├── Components.tsx   # Components table
│   │   ├── PreInquiry.tsx   # Pre-activity questions + hypothesis
│   │   ├── CircuitDiagram.tsx # Pin mapping + image placeholder
│   │   ├── Procedure.tsx    # Step-by-step with numbered circles
│   │   ├── CodeBlock.tsx    # Syntax-highlighted Arduino code
│   │   ├── ObservationSheet.tsx # Fillable data tables
│   │   ├── Analysis.tsx     # Analysis questions with text areas
│   │   ├── Conclusion.tsx   # Fill-in-the-blank + free response
│   │   ├── SelfAssessment.tsx # 3-state toggle checklist
│   │   ├── Extensions.tsx   # Tiered challenge cards
│   │   ├── TeacherAnswers.tsx # Purple section, teacher-only
│   │   └── Rubric.tsx       # IB 1-8 scale assessment table
│   └── shared/
│       ├── Badge.tsx
│       ├── Section.tsx      # Collapsible section with icon + title
│       ├── InputField.tsx   # Reusable text input / textarea
│       └── PrintButton.tsx
├── data/
│   └── activities.ts       # All 6 activities data (extract from JSX)
├── context/
│   └── AppContext.tsx       # Student/Teacher mode + progress state
└── styles/
    └── print.css           # Print-specific styles
```

## Design Requirements

### Before coding, use Stitch MCP to fetch design context:
```
List my Stitch projects
Get screen code for the Dashboard screen
Get screen code for the Activity Worksheet screen
```

Use the Stitch design HTML/CSS as the visual reference. Match the design tokens: colors, spacing, typography, border radius, shadows.

### Brand Colors (CSS variables):
```css
--sparkbee-navy: #1B2A4A;
--sparkbee-amber: #F5A623;
--sparkbee-light-navy: #E8EDF4;
--sparkbee-light-amber: #FFF3E0;
--sparkbee-teacher-purple: #7C3AED;
--sparkbee-teacher-bg: #F5F3FF;
```

### Key UI Patterns:
1. **Activity Cards**: Navy gradient header, white body, subtle hover shadow + amber border
2. **Worksheet Sections**: Collapsible with amber bottom-border on header, icon + title
3. **Code Blocks**: Dark navy background (#1B2A4A), monospace font, syntax highlighting for Arduino (keywords: void, int, pinMode, digitalWrite, analogWrite, delay, Serial, HIGH, LOW, INPUT, OUTPUT)
4. **Teacher-Only Sections**: Purple border-left (4px), light purple background, visible only when teacher mode is ON
5. **Fillable Fields**: Light gray background on focus-within, amber ring on focus, print shows as underlined blank
6. **Self-Assessment**: Three clickable pill buttons per skill: ✅ Got it (green), 🔄 Almost (amber), 🆘 Need help (red) — toggle states
7. **Sidebar Navigation**: Fixed left sidebar on worksheet pages, highlights current section on scroll (Intersection Observer)
8. **Print Mode**: Hide nav/sidebar, add page-break-before on major sections, show all teacher content if teacher mode

## Activity Data
Extract the ACTIVITIES array from sparkbee_classroom_bundle.jsx — it contains complete data for all 6 activities:
- #30 Blinking an LED (Beginner)
- #33 Driving RGB LED (Intermediate)
- #36 Auto Night Lamp (Intermediate)
- #38 Motor with Motor Driver (Advanced)
- #40 Obstacle Avoider Robot (Advanced)
- #43 Soil Moisture Monitor (Advanced/IoT)

Each activity has: outcomes, context, vocabulary, components, preInquiry, pinMapping, procedure, code, observationTable, analysisQs, teacherAnswers, teacherNotes, rubric, extensions, selfAssessment, conclusionTemplate.

## Build Order
1. Set up Next.js project with Tailwind + fonts
2. Create data/activities.ts with all activity data
3. Build shared components (Badge, Section, InputField)
4. Build layout (Navbar with mode toggle, Footer)
5. Build Dashboard page with ActivityCard grid + ProgressArc
6. Build worksheet page with all section components
7. Add Sidebar with scroll-spy navigation
8. Add teacher mode toggle that shows/hides purple sections
9. Add localStorage progress tracking
10. Add print CSS
11. Polish: animations, transitions, responsive desktop layout

## Critical Details
- The Sparkbee logo text uses the brand font with navy color and a small amber bee icon (🐝)
- Activity framework badges always show: IB MYP (blue), NGSS (green), NEP 2020 (amber)
- The progression arc at bottom of dashboard shows: Basic Output → PWM → Sensor → Motor → Robot → IoT
- Student/Teacher toggle should be a clean switch, not a checkbox
- Code blocks must be copy-able (copy button in top-right corner)
- All worksheet form data should persist in localStorage per activity ID
- The observation tables should have tab-navigation between cells

## DO NOT
- Use any UI library (no shadcn, no MUI) — build all components from scratch with Tailwind
- Make it mobile-responsive — this is desktop-only for now
- Add authentication — this is a standalone educational tool
- Use any database — localStorage only for progress/form state
