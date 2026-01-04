# 🎨 SoulSpace Customization Guide

This guide shows you how to customize every aspect of the SoulSpace platform to match your vision.

## 📝 Content Customization

### 1. Adding/Editing Companions

**File**: `src/data/boysData.js`

```javascript
// Add new companion to the companions array
{
  id: 9,  // Unique ID (increment from last)
  name: 'Your Name',
  age: 25,
  category: 'listener', // listener, motivator, comforter, bestfriend, mentor
  categoryTitle: 'Listener',
  image: 'https://images.unsplash.com/photo-...', // Unsplash URL
  bio: 'Your personal introduction and what you believe in...',
  emotionalSupportStyle: [
    'First style point',
    'Second style point',
    'Third style point',
    // ... add 3-5 points
  ],
  howIHelp: [
    'How I help point 1',
    'How I help point 2',
    // ... add 4-5 points
  ],
  availability: 'Available daily, 6 PM - 12 AM',
  interests: ['Interest1', 'Interest2', 'Interest3', 'Interest4']
}
```

### 2. Adding Support Categories

**File**: `src/data/boysData.js`

```javascript
// Add to supportCategories array
{
  id: 'newcategory',  // Unique ID
  title: 'Category Name',
  emoji: '🔥',  // Relevant emoji
  description: 'Short description of this support style',
  color: 'from-indigo-100 to-indigo-50',  // Tailwind gradient
  borderColor: 'border-indigo-300'  // Tailwind border color
}
```

### 3. Changing Hero Content

**File**: `src/pages/HomePage.jsx` (lines ~15-50)

```javascript
// Hero Title
<h1 className="text-5xl md:text-7xl font-bold ...">
  Welcome to SoulSpace
</h1>

// Hero Subtitle
<p className="text-xl md:text-2xl ...">
  Your custom tagline here
</p>

// Feature Highlights
<h3>Your Feature Title</h3>
<p>Your feature description</p>
```

### 4. Editing Footer Content

**File**: `src/components/Layout.jsx` (Footer component)

```javascript
// Change company name
<h3 className="text-2xl font-bold mb-4">💜 SoulSpace</h3>

// Update footer links
<Link to="/">Home</Link>
<a href="#about">About</a>

// Update contact info
<p className="text-purple-200 mb-2">Email: your-email@example.com</p>

// Change copyright year (auto-updates with currentYear)
&copy; {currentYear} Your Company Name
```

## 🎨 Design & Color Customization

### 1. Color Scheme

**File**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      soul: {
        primary: '#8b7ba1',      // Main purple
        secondary: '#d4c5e2',    // Light purple
        light: '#f5f3f8',        // Very light background
        accent: '#e8d7f1',       // Accent color
      }
    },
  },
}
```

### 2. Gradient Colors

**For Categories**: Update in `boysData.js`

```javascript
// Tailwind color combinations
color: 'from-blue-100 to-blue-50',      // Blue gradient
color: 'from-amber-100 to-amber-50',    // Gold gradient
color: 'from-rose-100 to-rose-50',      // Pink gradient
color: 'from-purple-100 to-purple-50',  // Purple gradient
color: 'from-teal-100 to-teal-50',      // Teal gradient

// Available Tailwind colors: slate, gray, zinc, neutral, stone, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose
```

### 3. Font Customization

**File**: `src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'YOUR_FONT', sans-serif;
}
```

**File**: `tailwind.config.js`

```javascript
fontFamily: {
  poppins: ['Your Font Name', 'sans-serif'],
}
```

### 4. Button Styles

**File**: `src/index.css`

```css
.btn-primary {
  @apply px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl;
}
```

## 🖼️ Image Customization

### 1. Replace Unsplash Images

**Find and Replace in `boysData.js`:**

```javascript
// Old (from Unsplash)
image: 'https://images.unsplash.com/photo-507003211169-0a1dd7228f2d?w=500&h=500&fit=crop'

// New (from your server)
image: '/images/alex.jpg'
// or
image: 'https://yourserver.com/images/alex.jpg'
```

### 2. Local Images

1. Create `public/images/` folder
2. Add your images
3. Reference as: `/images/imagename.jpg`

### 3. Adding Logos/Icons

```javascript
// In components
<img src="/logo.png" alt="Logo" className="h-10" />

// Or use emoji (easiest)
<span className="text-3xl">💜</span>
```

## 📱 Responsive Customization

### 1. Change Breakpoints

**File**: `tailwind.config.js`

```javascript
theme: {
  screens: {
    'sm': '640px',
    'md': '768px',  // Change this for tablets
    'lg': '1024px', // Change for desktop
    'xl': '1280px',
    '2xl': '1536px',
  }
}
```

### 2. Adjust Spacing

**In Components** - Common spacing:
```javascript
// Padding/Margin: p-4, m-4, py-20, px-4, etc.
className="py-20"      // 5rem vertical
className="px-4"       // 1rem horizontal
className="gap-8"      // 2rem gaps
```

### 3. Grid Columns

```javascript
// Desktop-first responsive grids
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
// 1 column mobile, 2 tablet, 4 desktop
```

## ✏️ Text & Content Changes

### 1. Home Page Sections

**File**: `src/pages/HomePage.jsx`

- Line 15: Hero title
- Line 18: Hero subtitle
- Line 23: Main description
- Line 35: Feature 1 title
- Line 36: Feature 1 description
- (etc. for all features)

### 2. Disclaimer Text

**File**: `src/pages/HomePage.jsx` (line ~150)

```javascript
<p className="text-gray-700 leading-relaxed">
  <strong>SoulSpace does NOT provide professional...</strong>
  Change this disclaimer text here
</p>
```

### 3. How It Works Steps

**File**: `src/pages/HomePage.jsx` (line ~190)

```javascript
{
  num: '1',
  title: 'Your Step Title',
  description: 'Your step description'
}
```

## 🔗 Link Customization

### 1. Navigation Links

**File**: `src/components/Layout.jsx` (Header component)

```javascript
<Link to="/" className="...">Home</Link>
<Link to="/#companions" className="...">Companions</Link>
<Link to="/#categories" className="...">Support Types</Link>
<a href="your-url">Contact</a>
```

### 2. Social Media Links

Add to Footer:
```javascript
<a href="https://twitter.com/soulspace" target="_blank">
  Twitter
</a>
<a href="https://instagram.com/soulspace" target="_blank">
  Instagram
</a>
```

## 🎯 Advanced Customization

### 1. Add New Pages

1. Create file in `src/pages/NewPage.jsx`:
```javascript
export function NewPage() {
  return (
    <div className="...">
      {/* Your content */}
    </div>
  );
}
```

2. Add route in `src/App.jsx`:
```javascript
<Route path="/newpage" element={<NewPage />} />
```

3. Add link in Header:
```javascript
<Link to="/newpage">New Page</Link>
```

### 2. Add Categories Filter

In `HomePage.jsx`:
```javascript
const [selectedCategory, setSelectedCategory] = useState(null);

const filteredCompanions = selectedCategory 
  ? companions.filter(c => c.category === selectedCategory)
  : companions;
```

### 3. Add Search Functionality

```javascript
const [searchTerm, setSearchTerm] = useState('');

const filteredCompanions = companions.filter(c =>
  c.name.toLowerCase().includes(searchTerm.toLowerCase())
);
```

## 🚀 Performance Optimizations

### 1. Image Lazy Loading

```javascript
<img 
  src={companion.image} 
  alt={companion.name}
  loading="lazy"  // Add this
  className="..."
/>
```

### 2. Optimize Tailwind

**File**: `tailwind.config.js` - Already configured with:
```javascript
content: [
  "./index.html",
  "./src/**/*.{js,jsx,ts,tsx}",
]
```

### 3. Code Splitting

Already handled by Vite - no changes needed!

## 📦 Deployment Customization

### 1. Meta Tags

**File**: `index.html`

```html
<meta name="description" content="Your custom description">
<meta name="keywords" content="emotional support, companions">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SoulSpace - Emotional Support Platform</title>
```

### 2. Favicon

```html
<link rel="icon" href="/heart.png" />
```

Add `heart.png` to `public/` folder.

## 🔐 Security Customization

### 1. Content Security Policy

Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self' https://images.unsplash.com;">
```

### 2. Environment Variables

Create `.env.local`:
```
VITE_API_URL=https://your-api.com
VITE_APP_NAME=SoulSpace
```

Use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## ✅ Testing Your Changes

1. Save file
2. Check browser (hot reload should update automatically)
3. If not, hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
4. Check mobile view: `F12` → Device Toggle

## 🐛 Troubleshooting Changes

| Issue | Solution |
|-------|----------|
| Changes not showing | Hard refresh, check file path |
| Styling broken | Check Tailwind classes exist, rebuild |
| Images not loading | Check URL, verify CORS enabled |
| Links not working | Check route exists, spelling correct |
| Components not rendering | Check export/import statements |

## 📋 Customization Checklist

- [ ] Update companion data (names, ages, images)
- [ ] Change colors in tailwind.config.js
- [ ] Update hero text
- [ ] Modify footer information
- [ ] Change support categories
- [ ] Add your company details
- [ ] Replace images with yours
- [ ] Update meta tags in index.html
- [ ] Test on mobile devices
- [ ] Build and deploy

## 🎓 Learning Resources

- **React Docs**: https://react.dev
- **React Router**: https://reactrouter.com
- **Tailwind CSS**: https://tailwindcss.com
- **Vite**: https://vitejs.dev
- **JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

**Happy customizing! Remember to test thoroughly after changes.** 💜
