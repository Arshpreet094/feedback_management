# 🚗 Driver Feedback & Sentiment Dashboard

A **React + Vite + Tailwind CSS** application built for the MoveInSync case study — a configurable post-trip feedback system with a real-time admin analytics dashboard.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup & Installation](#setup--installation)
- [Architecture](#architecture)
- [Design Decisions](#design-decisions)

---

## ✨ Features

### I. Configurable Feedback Form
- **Multi-Entity Support**: Rate Driver, Trip, App, and Marshal — each togglable via feature flags
- **Star Rating**: Interactive 1–5 star component with hover states and keyboard accessibility
- **Tag-based Chips**: Quick feedback tags (e.g., "Rash Driving", "Very Polite") with toggle selection
- **Free-text Area**: Optional comments with 500 character counter
- **Multi-step Progress**: Step-by-step form with progress indicator
- **Inline Validation**: Error messages on blur, not just submit
- **Submission UX**: Loading spinner, disabled button to prevent duplicates, success confirmation screen
- **Mobile-First Design**: Touch-friendly tap targets, responsive layout

### II. Admin Sentiment Dashboard
- **Overview Panel**: Total feedback, avg score, positive rate, flagged drivers (with date range toggle)
- **Sentiment Distribution**: Donut/Pie chart with Positive / Neutral / Negative breakdown
- **Progress Bars**: Visual percentage breakdown of each sentiment category
- **Driver Leaderboard**: Sortable, filterable table with color-coded rows (green/amber/red), expandable rows showing recent 5 feedbacks
- **Search & Filter**: Text search by name/ID, filter by score range

### III. Feedback Timeline
- **Chronological Feed**: Latest feedback submissions with entity type icon, sentiment badge, score, and text
- **Filters**: By entity type, sentiment, and specific driver
- **Paginated View**: Load more button with remaining count

### IV. Driver Detail Page
- **Driver Profile Card**: Name, ID, vehicle no., phone, flagged status, quick stats
- **30-Day Trend Chart**: Area/line chart showing sentiment score over time with alert threshold line
- **Tag Breakdown**: Horizontal bar chart of feedback tag frequency
- **Full Feedback History**: Paginated table with all feedback entries

### V. Alert System
- **Bell Icon**: Notification bell with unread count badge
- **Dropdown Panel**: List of alerts for drivers below threshold
- **Deep Links**: Each alert links directly to the driver's detail page

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework with hooks (useState, useMemo) |
| **Vite 7** | Fast build tool and dev server |
| **Tailwind CSS 4** | Utility-first CSS framework |
| **React Router v7** | Client-side routing |
| **Recharts** | Data visualization (Pie, Area, Bar charts) |

---

## 🚀 Setup & Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd driver-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## 🏗️ Architecture

```
src/
├── components/              # Reusable presentational components
│   ├── Navbar.jsx           # Navigation bar with alerts dropdown
│   ├── StarRating.jsx       # Interactive star rating (1-5)
│   ├── KPICard.jsx          # Glassmorphism KPI metric card
│   └── SentimentBadge.jsx   # Color-coded sentiment label
├── pages/                   # Route-level page components
│   ├── Dashboard.jsx        # Admin analytics overview + leaderboard
│   ├── FeedbackForm.jsx     # Multi-step configurable feedback form
│   ├── Timeline.jsx         # Chronological feedback feed
│   └── DriverDetail.jsx     # Individual driver analytics
├── data/
│   └── mockData.js          # Feature flags, mock drivers, feedback, trends
├── App.jsx                  # Root component with Router
├── main.jsx                 # Entry point
└── index.css                # Global styles + Tailwind + animations
```

### Component Architecture
- **Presentational Components** (`components/`): Reusable, stateless UI building blocks (StarRating, KPICard, SentimentBadge)
- **Page Components** (`pages/`): Route-level containers that manage local state and compose presentational components
- **Data Layer** (`data/`): Centralized mock data with feature flag configuration

### State Management
- **Local State**: All state is managed via React useState hooks at the page level
- **Feature Flags**: Configuration object in mockData.js, consumed by FeedbackForm via useState for real-time toggling
- **No Global Store**: Given the scope, React built-in hooks are sufficient. For production, consider Zustand or React Query for server state.

---

## 🎨 Design Decisions

1. **Dark Theme**: Chosen for a premium, modern analytics dashboard feel
2. **Glassmorphism Cards**: backdrop-blur + semi-transparent backgrounds for depth
3. **Gradient Accents**: Indigo-to-purple gradients for brand consistency
4. **Micro-animations**: fadeIn, slideIn transitions for polished UX
5. **Color-coded Scores**: Green (>=4.0) / Amber (2.5-3.9) / Red (<2.5) for instant visual parsing
6. **Recharts**: Lightweight, composable React charting library ideal for the visualization requirements
7. **Mobile-First**: Responsive grid layouts, touch-friendly interactive elements

---


Built for the MoveInSync Frontend Case Study assignment.
