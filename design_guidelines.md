# Design Guidelines: AI Travel Planner

## Design Approach
**Reference-Based Approach** inspired by modern travel platforms (Airbnb, Booking.com, Expedia) with emphasis on visual storytelling, trust-building, and seamless user journeys. The design prioritizes emotional engagement through destination imagery while maintaining clarity for complex itinerary information.

## Core Design Principles
1. **Visual Aspiration**: Use compelling travel imagery to inspire wanderlust
2. **Information Clarity**: Complex itineraries presented in digestible, scannable formats
3. **Trust & Professionalism**: Clean layouts that build confidence in AI-generated plans
4. **Effortless Interaction**: Minimize friction in trip planning and booking flows

---

## Typography

**Primary Font**: Inter (Google Fonts) - clean, modern, excellent readability
**Accent Font**: Playfair Display (Google Fonts) - elegant serif for hero headlines

### Type Scale
- **Hero Headlines**: 3.5rem (56px) / Playfair Display / Bold
- **Section Headers**: 2.5rem (40px) / Inter / Semibold
- **Subsections**: 1.75rem (28px) / Inter / Semibold
- **Body Large**: 1.125rem (18px) / Inter / Regular (trip descriptions, featured content)
- **Body Standard**: 1rem (16px) / Inter / Regular (general content, form labels)
- **Body Small**: 0.875rem (14px) / Inter / Regular (metadata, secondary info)
- **Captions**: 0.75rem (12px) / Inter / Medium (badges, tags, timestamps)

---

## Layout System

**Spacing Units**: Use Tailwind spacing of 2, 4, 6, 8, 12, 16, 20, 24, 32 consistently
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Tight groupings: space-y-2 to space-y-4

**Containers**: 
- Max width: max-w-7xl (1280px) for main content
- Form containers: max-w-2xl (672px)
- Text content: max-w-3xl (768px)

**Grid Systems**:
- Trip cards: 3-column grid on desktop (lg:grid-cols-3), 2-column tablet (md:grid-cols-2), single mobile
- Itinerary days: 2-column split on desktop (lg:grid-cols-2), stack mobile
- Dashboard stats: 4-column on desktop (lg:grid-cols-4), 2-column mobile

---

## Page-Specific Layouts

### Landing Page
**Hero Section** (80vh):
- Full-width background image (stunning travel destination)
- Center-aligned headline + subheadline
- Primary CTA button with blurred background (backdrop-blur-sm with semi-transparent background)
- Search/planning form embedded directly in hero or just below

**Features Section** (py-20):
- 3-column grid showcasing: AI Planning, Cost Optimization, Personalization
- Icon + headline + description format per card
- Subtle card elevation with hover lift effect

**How It Works** (py-24):
- 3-step visual timeline (horizontal on desktop, vertical mobile)
- Numbered circles + title + description
- Supporting illustrations or icons

**Social Proof** (py-20):
- 2-3 column testimonial cards with user photos
- Trip stats banner (e.g., "10,000+ trips planned, $2M+ saved")

**CTA Section** (py-16):
- Full-width accent background
- Centered headline + button
- "Start Planning Your Dream Trip" messaging

### Trip Planning Form Page
- Centered form (max-w-2xl)
- Generous field spacing (space-y-6)
- Multi-step visual indicator at top if using stepped form
- Input groups: Destination, Budget (with currency symbol), Dates (date pickers), Travelers (counter), Preferences (tags/checkboxes)
- Large, prominent "Generate Itinerary" button
- Suggested destinations or recent searches sidebar (optional enhancement)

### Generated Itinerary Page
**Summary Card** (top):
- Destination name + dates
- Total cost breakdown (prominent, large)
- Key highlights (duration, travelers, weather summary)
- Primary action buttons: "Save Trip", "Modify Plan", "Book Now"

**Daily Itinerary** (main content):
- Day-by-day accordion or card format
- Each day card shows: Day number/date, activities list, meal suggestions, estimated daily cost
- Timeline visualization with morning/afternoon/evening segments
- Activity cards with: icon, time, title, description, cost

**Accommodation & Transport** (sidebar or separate section):
- Hotel recommendations with star rating, price, location
- Flight/transport options with departure times, cost, duration
- Map integration placeholder

**Weather Panel**:
- 5-7 day forecast with icons and temperatures
- Best time to visit recommendations

### User Dashboard
**Stats Overview** (top):
- 4-metric cards: Total Trips, Total Saved, Upcoming Trips, Countries Visited
- Icon + number + label format

**Trips Grid**:
- Card-based layout (3-column desktop)
- Each card: Destination image, title, dates, cost, status badge
- Quick actions: View, Edit, Delete (icon buttons)
- Filter/sort controls above grid (dropdown selectors)

### Trip Details Page
- Breadcrumb navigation at top
- Trip header with destination image banner
- Full itinerary expansion (similar to generated itinerary layout)
- Action buttons: "Book This Trip", "Regenerate Plan", "Adjust Duration"
- Modification sidebar for quick edits

---

## Component Library

### Buttons
- **Primary**: Rounded (rounded-lg), medium padding (px-6 py-3), medium font weight
- **Secondary**: Outlined variant with border
- **CTA on Images**: Blurred background (backdrop-blur-md bg-white/20)

### Cards
- **Trip Cards**: Rounded corners (rounded-xl), subtle shadow (shadow-md), hover lift (hover:shadow-xl transition)
- **Feature Cards**: Light border, minimal shadow, centered content
- **Itinerary Day Cards**: Bordered left accent, expandable/collapsible

### Form Elements
- Input fields: Rounded (rounded-lg), medium padding (px-4 py-3), border on all states
- Labels: Above inputs, medium weight, small spacing below (mb-2)
- Date pickers: Calendar icon inline
- Budget input: Currency symbol prefix inside field

### Navigation
- **Header**: Sticky top, semi-transparent background with blur (bg-white/80 backdrop-blur-lg)
- Logo left, navigation center/right, user menu far right
- Mobile: Hamburger menu with slide-in drawer

### Badges & Tags
- **Status badges**: Rounded-full, small padding (px-3 py-1), uppercase text (text-xs)
- **Category tags**: Rounded-md, clickable, with subtle hover state

### Icons
Use **Heroicons** (outline style primarily, solid for emphasis)
- Consistent 24px size for standard UI elements
- 20px for inline text icons
- 32px+ for feature section icons

---

## Images

### Hero Section
Large, high-quality travel destination image (e.g., tropical beach at sunset, mountain landscape, iconic city skyline). Should evoke wanderlust and adventure. Full-width, 80vh height, with subtle overlay gradient for text readability.

### Landing Page Features
Optional small accent images or illustrations for each feature card (AI brain icon, savings piggy bank, customization sliders).

### Trip Cards (Dashboard)
Destination thumbnail images (16:9 ratio) - recognizable landmarks or scenic views of each location. Should be vibrant and inviting.

### Itinerary Page
Destination header image (same as trip card but larger, banner style). Activity-specific small icons (dining, sightseeing, adventure, relaxation).

### Testimonials
Circular user avatars (if using real testimonials) or generic placeholder avatars.

---

## Spacing & Rhythm

**Vertical Rhythm**:
- Landing sections: py-16 (mobile) to py-24 (desktop)
- Card internal padding: p-6 (mobile) to p-8 (desktop)
- Form sections: space-y-6
- List items: space-y-4

**Horizontal Spacing**:
- Page margins: px-4 (mobile) to px-8 (desktop), contained in max-w-7xl
- Card grid gaps: gap-6 (mobile) to gap-8 (desktop)
- Button groups: space-x-3

---

## Interactions & Micro-animations

**Minimal, purposeful animations only**:
- Card hover: Slight lift (translateY) with shadow increase
- Button hover: Subtle scale (scale-105) or background darken
- Page transitions: Smooth fade-in for new content loads
- Form feedback: Input focus states with subtle border highlight

**No** scroll-triggered animations, parallax effects, or loading spinners beyond simple opacity changes.

---

## Accessibility

- Minimum touch target: 44x44px for all interactive elements
- Form inputs with visible labels and placeholders
- Clear focus states with visible outline offset
- Sufficient contrast ratios for all text (WCAG AA minimum)
- Semantic heading hierarchy maintained throughout

---

This design creates a modern, trustworthy travel planning experience that balances emotional appeal through imagery with functional clarity for complex trip information.