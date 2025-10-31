# Design Guidelines: Enhanced Event Management Platform

## Design Approach

**Reference-Based Design** drawing inspiration from:
- **Airbnb**: For discovery interface, card-based layouts, and browsing experience
- **Spotify**: For content organization, category filtering, and visual hierarchy
- **Instagram**: For image-first presentation and social engagement patterns
- **Linear**: For clean typography and dashboard interfaces

**Core Principle**: Create a visually immersive, discovery-first platform that makes finding and attending events feel exciting and effortless.

---

## Typography System

**Font Families** (Google Fonts):
- **Primary**: Inter (headings, UI elements, buttons) - weights 400, 500, 600, 700
- **Secondary**: Manrope (body text, descriptions) - weights 400, 500, 600

**Type Scale**:
- Hero Headlines: text-5xl to text-7xl, font-bold
- Page Titles: text-4xl, font-semibold
- Section Headers: text-3xl, font-semibold
- Card Titles: text-xl, font-semibold
- Body Large: text-lg, font-normal
- Body Default: text-base
- Metadata/Labels: text-sm, font-medium
- Micro Copy: text-xs

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** for consistency
- Component padding: p-4, p-6, p-8
- Section spacing: py-16, py-20, py-24
- Grid gaps: gap-6, gap-8
- Element margins: m-2, m-4, m-8

**Container Strategy**:
- Full-width sections: w-full with max-w-7xl mx-auto px-6
- Content sections: max-w-6xl mx-auto
- Narrow content: max-w-4xl mx-auto
- Event cards grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4

**Responsive Breakpoints**: Follow Tailwind defaults (sm, md, lg, xl, 2xl)

---

## Component Library

### Navigation
- **Desktop Header**: Fixed top navigation with logo left, search bar center, user menu right, height h-20
- **Search Bar**: Prominent centered search with autocomplete dropdown, icon-left input field, rounded-full styling
- **Category Pills**: Horizontal scrollable pill navigation below header for event categories, gap-2

### Event Discovery
- **Event Cards**: 
  - Image aspect ratio 16:9 with rounded-lg corners
  - Overlay gradient on hover with event date badge (top-left, rounded-md, backdrop-blur)
  - Title, venue, date/time in card footer with p-4
  - Favorite icon (top-right absolute positioning)
  - Price badge (bottom-right on image)

- **Featured Events Section**: 
  - Large hero cards with 2:1 aspect ratio
  - Grid layout: 1 large card + 2 stacked smaller cards on desktop
  - Prominent CTAs with backdrop-blur backgrounds when over images

### Ticket Purchasing Flow
- **Ticket Selection Cards**: 
  - Border-2 cards with rounded-xl
  - Radio button selection pattern
  - Ticket name, price, quantity selector, benefits list
  - Grid layout for multiple ticket types: grid-cols-1 lg:grid-cols-2 gap-6

- **Checkout**: 
  - Two-column layout (order summary left, payment right on desktop)
  - Sticky order summary on scroll
  - Progress indicator at top (steps: tickets → details → payment → confirmation)

### Organizer Dashboard
- **Stats Cards**: Grid layout with metric cards showing attendee count, revenue, views
  - Large number display (text-4xl font-bold)
  - Label below (text-sm)
  - Icon top-right, p-6 padding, rounded-xl

- **Event Management Table**: 
  - Alternating row treatment
  - Column headers with sort indicators
  - Action buttons in last column (edit, analytics, duplicate)
  - Status badges (rounded-full, text-xs, px-3 py-1)

### Forms & Inputs
- **Input Fields**: 
  - Consistent h-12 height
  - Rounded-lg borders
  - Label above with text-sm font-medium, mb-2
  - Focus states with ring-2 treatment
  - Error states with red accent and helper text

- **File Upload**: 
  - Drag-and-drop zone with dashed border
  - Image preview thumbnails in grid-cols-3 gap-4
  - Upload progress indicators

### Interactive Elements
- **Buttons**:
  - Primary CTA: px-6 py-3, text-base, font-semibold, rounded-lg
  - Secondary: Similar sizing with different treatment
  - Icon buttons: h-10 w-10, rounded-full for compact actions
  - When over images: backdrop-blur-sm background

- **Modals/Overlays**: 
  - Centered max-w-2xl
  - Backdrop blur with semi-transparent background
  - Rounded-2xl with p-8 padding
  - Close button (top-right, h-10 w-10)

---

## Page Layouts

### Landing Page (Marketing)
1. **Hero Section** (h-screen with max-h-[800px]):
   - Large hero image/video background covering full section
   - Centered headline (text-6xl font-bold) and subheadline (text-xl)
   - Primary CTA button with backdrop-blur background
   - Search bar component overlaying hero bottom area

2. **Featured Events Grid**: 3-column grid showcasing upcoming popular events

3. **Category Browsing**: Multi-column grid (4-6 columns) with image cards for event categories

4. **How It Works**: 3-column feature explanation with icons, titles, descriptions

5. **For Organizers Section**: Split layout - image left, content right with bullet points and CTA

6. **Social Proof**: 3-column testimonials with attendee photos and quotes

7. **Footer**: 4-column layout with links, newsletter signup form, social icons

### Event Discovery Page
- Hero search bar with filter pills below
- Sidebar filters (left, w-64): categories, date range, price range, location
- Main content (flex-1): Event card grid with lazy loading
- Map view toggle showing events on interactive map

### Event Detail Page
- Hero image (aspect-[21/9], max-h-96)
- Two-column layout: Event details left (2/3 width), ticket purchase card right (1/3, sticky)
- Tabs for Description, Schedule, Location (map embed), Reviews
- Related events carousel at bottom

### Organizer Dashboard
- Side navigation (w-64, fixed)
- Top stats row (4 metric cards)
- Events table with tabs (Upcoming, Past, Drafts)
- Analytics charts below (grid-cols-2)

---

## Images & Visual Assets

**Icons**: Use Heroicons (outline for default, solid for active states) via CDN

**Images Section**:
1. **Landing Hero**: Large lifestyle image showing people at an exciting event (concert, festival, or conference), aspect 21:9, position center
2. **Category Cards**: Representative images for each category (music, sports, arts, food, etc.)
3. **Event Cards**: Event-specific promotional images, aspect 16:9
4. **For Organizers**: Dashboard mockup or photo of event organizer using tablet
5. **Testimonials**: Circular headshots of attendees, h-16 w-16 rounded-full

---

## Accessibility & Interaction

- All interactive elements minimum h-10 touch target
- Form inputs maintain consistent h-12 height
- Focus states: ring-2 with appropriate offset
- Skip navigation link for keyboard users
- Semantic HTML with proper heading hierarchy
- Alt text for all event images
- Loading skeletons for async content

**Animations**: Minimal and purposeful
- Card hover: Gentle scale transform (scale-105 transition-transform)
- Button hover: Subtle opacity shift
- Modal entrance: Fade in with slight scale
- No scroll-triggered animations except lazy image loading

This design creates a modern, discovery-first event platform that prioritizes visual content while maintaining usability and clarity throughout the entire user journey.