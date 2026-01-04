# 🗺️ SoulSpace Navigation Guide

## Routes & Pages

### Home Page
**Route**: `/` or `/index`
**URL**: http://localhost:5174/

**Sections on Home Page:**
1. **Hero Section** - Welcome message, key features
2. **What is SoulSpace** - Platform explanation & mission
3. **Important Disclaimer** - Professional care notice
4. **Support Categories** - 5 category cards with emojis
5. **Featured Companions** - 8 companion cards
6. **How It Works** - 4-step process
7. **Testimonials** - User reviews
8. **Final CTA** - Call to action section

### Companion Profile Pages
**Route Pattern**: `/companion/:id`
**Examples**:
- Alex (Listener): http://localhost:5174/companion/1
- Jordan (Motivator): http://localhost:5174/companion/2
- River (Comforter): http://localhost:5174/companion/3
- Sam (Best-Friend): http://localhost:5174/companion/4
- Casey (Mentor): http://localhost:5174/companion/5
- Morgan (Listener): http://localhost:5174/companion/6
- Quinn (Motivator): http://localhost:5174/companion/7
- Taylor (Comforter): http://localhost:5174/companion/8

**Sections on Profile Page:**
1. **Breadcrumb Navigation** - Back to companions
2. **Large Profile Image** - With category badge
3. **About Me** - Companion's introduction
4. **Support Style** - Grid of support characteristics
5. **How I Help** - Numbered list of benefits
6. **Interests** - Tags of hobbies/interests
7. **Availability** - Schedule information
8. **Support Category Info** - Detailed explanation
9. **Important Reminder** - Disclaimer
10. **Connect CTA** - Call to action button
11. **Other Companions** - 3 other companion cards
12. **View All** - Link to see all companions

## Component Structure

```
App
└── Layout
    ├── Header
    │   ├── Logo (links to /)
    │   └── Navigation Links
    └── Main Content
    │   ├── HomePage
    │   │   ├── Hero Section
    │   │   ├── What is SoulSpace
    │   │   ├── Disclaimer
    │   │   ├── Categories Component
    │   │   ├── CompanionGrid Component
    │   │   ├── How It Works
    │   │   ├── Testimonials
    │   │   └── Final CTA
    │   │
    │   └── ProfilePage
    │       ├── Breadcrumb
    │       ├── Profile Image
    │       ├── Quick Info Card
    │       ├── About Me
    │       ├── Support Style
    │       ├── How I Help
    │       ├── Interests
    │       ├── Availability
    │       ├── Support Category Info
    │       ├── Disclaimer
    │       ├── Connect CTA
    │       └── Other Companions
    │
    └── Footer
        ├── Brand & Description
        ├── Quick Links
        ├── Resources
        ├── Contact Info
        └── Disclaimer & Copyright
```

## Navigation Elements

### Header Navigation
- **Logo/Home** - Clicks to `/`
- **Home Link** - To `/`
- **Companions Link** - Scrolls to companions on home page
- **Support Types Link** - Scrolls to categories
- **Contact Link** - Placeholder for contact info

### Home Page Navigation
- **"Explore Companions" Button** - Scrolls to companions section
- **Companion Cards** - Link to `/companion/:id` (e.g., `/companion/1`)
- **"View Profile" Button** - Links to companion detail page
- **"Connect Now" Button** - CTA (could be extended for booking)
- **Footer Links** - Various navigation options

### Companion Profile Navigation
- **"Back to Companions"** - Returns to home page
- **"Connect Now" Button** - CTA on profile
- **Other Companions Cards** - Link to other companion profiles
- **"View All Companions"** - Returns to home

### Footer Navigation
- **Logo** - Links to home
- **Home, About, Support** - Navigation links
- **FAQ, Safety Tips, Privacy** - Resource links
- **Support Email** - Contact information

## Keyboard Navigation

### Home Page
- `Tab` - Cycle through buttons and links
- `Enter` - Click focused button/link
- `Space` - Activate button
- Scroll to navigate sections

### Profile Pages
- `Tab` - Navigate through content
- Back button - Browser back navigation

## Mobile Navigation

### On Mobile Devices
- Header navigation responsive
- Single column layout
- Cards stack vertically
- Touch-friendly buttons
- Smooth scrolling

### Sticky Elements
- Header stays at top while scrolling
- Profile image stays visible (on desktop)
- "Connect Now" button always accessible

## Quick Links Summary

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Main landing page |
| Alex Profile | `/companion/1` | Listener companion |
| Jordan Profile | `/companion/2` | Motivator companion |
| River Profile | `/companion/3` | Comforter companion |
| Sam Profile | `/companion/4` | Best-Friend companion |
| Casey Profile | `/companion/5` | Mentor companion |
| Morgan Profile | `/companion/6` | Listener companion |
| Quinn Profile | `/companion/7` | Motivator companion |
| Taylor Profile | `/companion/8` | Comforter companion |

## Scrollable Sections

### Home Page Sections
- `#companions` - Companion cards section
- `#categories` - Support categories section

Use internal links: `<Link to="/#companions">`

## Component Hierarchy

```
Layout (Global Wrapper)
├── Header (Navigation)
├── Main Content
│   ├── HomePage or ProfilePage
│   └── Dynamically loaded based on route
└── Footer (Global Footer)
```

## Data Flow

```
boysData.js (Raw Data)
    ↓
    ├── HomePage
    │   ├── Uses: companions, supportCategories, testimonials
    │   ├── Components: Categories, CompanionGrid
    │   └── Displays: Home page sections
    │
    └── ProfilePage
        ├── Uses: companions, supportCategories
        ├── Gets ID from: useParams()
        ├── Finds companion by: companions.find(c => c.id === parseInt(id))
        └── Displays: Full companion profile
```

## External Links

- **Unsplash Images** - https://images.unsplash.com/
- **Google Fonts** - Poppins font imported
- **No external APIs** - All data is local

## Error Handling

### 404 - Companion Not Found
- **When**: User goes to `/companion/999` (non-existent ID)
- **Shows**: "Companion Not Found" message
- **Link**: Back to home button

### Invalid Route
- React Router will show nothing (can be customized with 404 page)

---

## Tips for Navigation

1. **From Home to Profile**: Click "View Profile" on any companion card
2. **From Profile to Home**: Click "Back to Companions" link
3. **Change Companions**: Use "Explore Other Companions" section on profile
4. **Browse Categories**: Scroll to "Types of Emotional Support" on home
5. **Mobile**: All navigation responsive and touch-friendly

---

**Remember**: All navigation is client-side (React Router), so it's fast and smooth with no page reloads!
