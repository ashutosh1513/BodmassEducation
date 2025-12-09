# 🎓 Bodmas Education Homepage Recreation

A pixel-perfect recreation of the Bodmas Education website homepage using **React** and **Tailwind CSS**.

![Built with React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![Styled with Tailwind](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173/`

---

## ✨ Features Implemented

### ✅ Phase 1: Command Center (Header & Navigation)
- Top bar with contact information and social media links
- Main navigation with logo and menu items
- **Mega menu** for Medical section with NEET UG/PG subcategories
- Mobile-responsive hamburger menu
- Sticky navigation on scroll

### ✅ Phase 2: Hero Section & Engagement Triggers
- Auto-rotating hero carousel (3 slides)
- Live countdown timer to December 13, 2025
- Infinite scrolling news ticker
- **Floating widgets**:
  - WhatsApp button (bottom-left)
  - AI Bot button (bottom-right)
  - Call Now button (mobile only)

---

## 🎨 Design System

| Element | Value |
|---------|-------|
| **Primary Color** | Deep Blue (`#1e3a8a`) |
| **Secondary Color** | Orange/Red (`#ea580c`) |
| **Font Family** | Inter (Google Fonts) |
| **Layout** | Dense, professional, utility-first |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── TopBar.jsx              # Contact info & social links
│   ├── Navbar.jsx              # Main navigation with mega menu
│   ├── HeroSection.jsx         # Auto-rotating carousel
│   ├── CountdownTimer.jsx      # Live countdown component
│   ├── NewsTicker.jsx          # Scrolling news ticker
│   ├── FloatingWidgets.jsx     # WhatsApp, AI Bot, Call buttons
│   └── index.js                # Component exports
├── App.jsx                      # Main application
├── index.css                    # Tailwind directives + custom animations
└── main.jsx                     # React entry point
```

---

## 🛠️ Tech Stack

- **Framework**: React 18.3 with Vite
- **Styling**: Tailwind CSS 3.x
- **Icons**: Lucide React
- **Animation**: Framer Motion (optional), CSS animations
- **Build Tool**: Vite 7.x

---

## 📋 Upcoming Phases

### Phase 3: Information Feeds
- Notification dashboard with scrollable list
- "About Bodmas" section with video embed

### Phase 4: E-Commerce Services Grid
- Pricing cards (MBBS, MD/MS, Dental, Veterinary, Ayush)
- Hover effects and "Popular" badges

### Phase 5: Trust Builders & Footer
- Founder spotlight section
- Blog/news grid
- Multi-column footer with newsletter signup

---

## 🎯 Key Highlights

- ✨ **Pixel-perfect UI** matching the original design
- 📱 **Fully responsive** on all devices
- ⚡ **Fast performance** with Vite HMR
- 🎨 **Modern design** with smooth animations
- ♿ **Accessible** with semantic HTML and ARIA labels
- 🧩 **Modular components** for easy maintenance

---

## 📸 Screenshots

> **Note**: Open the development server to see the live demo with all interactive features including the mega menu, carousel auto-rotation, and live countdown timer.

---

## 📄 License

This is a recreation project for demonstration purposes.

---

**Status**: ✅ Phase 1 & 2 Complete | 🔨 Phase 3-5 Pending
