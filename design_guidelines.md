# Police Dashboard Design Guidelines

## Design Decision Framework
**Approach**: Design System Approach (Carbon Design/Government Standards)
- **Justification**: Utility-focused application for emergency responders requiring efficiency, reliability, and clear information hierarchy
- **Design System**: Government/Enterprise standards with emphasis on accessibility and professional appearance
- **Principles**: Clarity, efficiency, trust, and rapid comprehension under pressure

## Core Design Elements

### A. Color Palette
**Primary Colors**:
- Dark Mode: 220 15% 15% (primary background), 220 20% 25% (secondary background)
- Light Mode: 220 10% 98% (primary background), 220 15% 95% (secondary background)
- Brand: 220 70% 45% (government blue for headers and primary actions)

**Status Colors**:
- High Risk: 0 75% 55% (red for critical alerts)
- Medium Risk: 35 85% 60% (orange for warnings)
- Low Risk: 140 60% 50% (green for safe status)
- Success: 140 70% 45% (for completed actions)

### B. Typography
- **Primary Font**: Inter (Google Fonts) for excellent readability
- **Headers**: 600 weight, sizes 24px-32px for section titles
- **Body Text**: 400-500 weight, 14-16px for data display
- **Monospace**: JetBrains Mono for IDs, timestamps, and technical data

### C. Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, and 8 (p-4, m-6, gap-8, etc.)
- Consistent 4-unit padding for cards and sections
- 6-unit margins for component separation
- 8-unit spacing for major section breaks

### D. Component Library

**Navigation Sidebar**:
- Fixed left panel (280px width) with section icons
- Active state highlighting with blue accent strip
- Clean typography with consistent spacing

**Alert Cards**:
- Structured cards with clear information hierarchy
- Color-coded left border indicating risk level
- Action buttons grouped at bottom with consistent styling
- Status indicators using colored badges

**Interactive Map**:
- Clean, professional mapping interface
- Color-coded markers matching risk level system
- Minimal UI overlay with essential controls only

**Data Tables**:
- Clean rows with alternating background colors
- Sortable headers with clear visual indicators
- Consistent padding and typography hierarchy

**Action Buttons**:
- Primary: Blue background for main actions (DISPATCH, SEND)
- Secondary: Outline style for secondary actions
- Danger: Red background for critical actions
- Consistent padding and clear iconography

**Forms and Inputs**:
- Clean, professional form styling
- Consistent focus states and validation styling
- Dark mode compatible input fields

### E. Specific Section Layouts

**Anomaly Alerts & Reports**:
- Two-column layout: 40% tourist list, 60% interactive map
- Card-based list with essential information prioritized
- Clear action button placement below each entry

**Emergency Dispatch**:
- Priority queue layout with prominent HIGH RISK indicators
- Automated suggestions in clearly defined panels
- Large, accessible dispatch buttons

**Incident Reports**:
- Full-width table with filtering sidebar
- Metrics dashboard with clean data visualization
- Search and filter controls prominently placed

**Geofence Zones**:
- Map-centric interface with drawing tools sidebar
- Zone management panel with clear categorization

## Professional Government Styling
- Clean, institutional appearance without being sterile
- High contrast for accessibility compliance
- Professional color scheme avoiding bright or playful colors
- Consistent government-style iconography
- Clear visual hierarchy supporting rapid decision-making

## Responsive Considerations
- Desktop-first design optimized for large screens
- Tablet compatibility with collapsible sidebar
- Essential information always visible
- Touch-friendly action buttons on mobile interfaces

## Visual Hierarchy
- Critical alerts receive highest visual priority
- Risk levels clearly distinguished through color and typography
- Action items prominently positioned
- Supporting information styled to be informative but not distracting