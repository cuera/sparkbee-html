# DESIGN.md — Sparkbee Classroom Bundle

## Brand Identity
- **Name**: Sparkbee (by Springhive Labs)
- **Tagline**: STEM Robotics Learning Programme
- **Tone**: Professional educational, clean, trustworthy, premium but accessible

## Colors

### Primary
| Token | Hex | Usage |
|-------|-----|-------|
| navy | #1B2A4A | Primary brand, headers, card headers, code bg |
| amber | #F5A623 | Accent, CTAs, hover states, section dividers |
| white | #FFFFFF | Page background, card bodies |

### Secondary
| Token | Hex | Usage |
|-------|-----|-------|
| light-navy | #E8EDF4 | Info backgrounds, progression arc bg |
| light-amber | #FFF3E0 | Context sections, modification challenge bg |
| teacher-purple | #7C3AED | Teacher-only borders and badges |
| teacher-bg | #F5F3FF | Teacher-only section backgrounds |

### Semantic
| Token | Hex | Usage |
|-------|-----|-------|
| success | #059669 | Got it ✅, correct, green LED |
| warning | #D97706 | Almost 🔄, attention, yellow LED |
| danger | #DC2626 | Need help 🆘, alert, red LED, safety warnings |
| info | #2563EB | IB framework badge, links |

### Neutrals
| Token | Hex | Usage |
|-------|-----|-------|
| gray-50 | #F9FAFB | Alternate table rows, input backgrounds |
| gray-200 | #E5E7EB | Borders, dividers |
| gray-500 | #6B7280 | Secondary text, labels |
| gray-900 | #111827 | Primary body text |

## Typography

### Font Stack
- **Headings**: "Space Grotesk", sans-serif — weight 600/700
- **Body**: "Plus Jakarta Sans", sans-serif — weight 400/500
- **Code**: "JetBrains Mono", "Fira Code", monospace — weight 400

### Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Page title | 28px | 700 | 1.2 |
| Section heading | 18px | 600 | 1.3 |
| Card title | 16px | 600 | 1.3 |
| Body text | 14px | 400 | 1.6 |
| Small / labels | 12px | 500 | 1.4 |
| Code | 13px | 400 | 1.5 |
| Badge text | 11px | 600 | 1.0 |

## Spacing
- **Page padding**: 32px horizontal, 24px vertical
- **Card padding**: 20px
- **Section gap**: 24px between sections
- **Element gap**: 12px between items within a section
- **Table cell padding**: 10px 12px

## Components

### Activity Card
- Border radius: 12px
- Header: navy gradient (135deg, #1B2A4A → #2a3f6a), 16px padding
- Body: white, 12px padding
- Hover: box-shadow 0 8px 24px rgba(27,42,74,0.15), border-color amber
- Transition: all 0.2s ease

### Section Header
- Icon (emoji) + title text in navy
- Bottom border: 2px solid amber
- Padding bottom: 8px
- Margin bottom: 12px

### Badge
- Border radius: 6px
- Padding: 2px 8px
- Font size: 11px, weight 600
- Variants: blue (IB), green (NGSS), amber (NEP), purple (level), gray (default)

### Input Field
- Border: 1px solid gray-200
- Border radius: 8px
- Padding: 8px 12px
- Focus: ring-2 ring-amber-300, bg white
- Print: border-bottom only, no background

### Code Block
- Background: navy (#1B2A4A)
- Text: #E0E0E0
- Border radius: 8px
- Padding: 16px
- Copy button: top-right, small, semi-transparent white
- Syntax highlighting: keywords (blue #64B5F6), functions (amber #FFB74D), comments (gray #78909C), strings (green #81C784), numbers (purple #CE93D8)

### Teacher Section
- Border-left: 4px solid teacher-purple
- Background: teacher-bg (#F5F3FF)
- Border radius: 8px (right corners only)
- Label badge: purple on light purple

### Rubric Table
- Header: purple-800 bg, white text
- Cells: alternating purple-50 / white
- Font size: 12px
- Column widths: criterion 20%, emerging 20%, developing 20%, proficient 20%, advanced 20%

### Self-Assessment Row
- Three pill buttons per skill
- Active state: filled with semantic color + white text
- Inactive: outlined, gray border
- Transition: background 0.15s ease

### Sidebar Navigation
- Fixed left, width 220px
- Background: white with right border
- Items: icon + label, 12px font
- Active: amber left border (3px), navy text, light-amber bg
- Inactive: gray-500 text

## Layout

### Dashboard
- Max width: 1280px, centered
- Top bar: full width, 64px height, sticky
- Grid: 3 columns, 16px gap
- Progression arc: full width below grid, 80px height

### Worksheet Page
- Sidebar: 220px fixed left
- Content: max-width 800px, centered in remaining space
- Sticky section indicator at top of content area

### Print
- Hide: sidebar, navbar, buttons, mode toggle
- Show: all content including teacher sections if teacher mode
- Page break before: Procedure, Code, Observation, Analysis, Rubric
- Font size: reduce by 15%
- Input fields: show as underlined blanks

## Animations
- Card hover: translateY(-2px) + shadow, 0.2s ease
- Section collapse: max-height transition, 0.3s ease
- Mode toggle: slider slide 0.2s ease
- Page load: stagger fade-in on cards, 0.05s delay per card
- Scroll spy: sidebar highlight smooth transition 0.15s

## Iconography
- Use Lucide React icons throughout
- Section icons: emoji (📋 🎯 🌍 📖 🔧 🤔 ⚡ 🛠️ 💻 🔬 🧠 ✅ 📊 🚀)
- Navigation icons: 16px, stroke-width 2
- Action icons: 14px in buttons

## Do Not
- Use gradients on buttons (flat only)
- Use rounded avatars or profile images
- Add chat/messaging features
- Use card shadows heavier than 0 4px 12px rgba(0,0,0,0.08)
- Use any color not in the palette above
