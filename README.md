# Scheduling System

A modern, lightweight scheduling system built to simplify meeting coordination. Similar to Calendly, it allows users to define their availability and share dynamic, consolidated booking links with others for conflict-free scheduling.

## 🚀 Project Overview

This project consists of a high-performance **Node.js (Express)** backend and a premium **React** frontend. It follows a feature-driven architecture with a strong emphasis on clean code, type safety, and a premium user experience.

### 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Vanilla CSS (Glassmorphism & Modern Design)
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens) with Secure Password Hashing (Bcrypt)
- **Validation**: Joi (Server-side) & Custom Hooks (Client-side)
- **Communication**: RESTful API with custom HTTP Client

## ✨ Key Functionalities

### 📅 User Availability (Host)
- **Flexible Scheduling**: Define multiple availability slots with individual start and end times.
- **Conflict Detection**: Built-in logic to prevent overlapping availability slots.
- **Chronological Sorting**: Availability is always organized from morning to evening across all views.
- **Smart Feedback**: Real-time success notifications and descriptive error messages.

### 🔗 Dynamic Booking Links
- **Day Consolidation**: Automatically bundles multiple slots for the same day into a single logical link.
- **Auto-Sync**: Newly added availability for a day is automatically reflected in existing links.
- **Link Management**: Dashboard to track, copy, and open generated links in new tabs.
- **Unique Slugs**: Secure, randomized URLs for privacy.

### 🛡 Conflict-Free Booking (Visitor)
- **30-Minute Slots**: Automatically segments availability blocks into bookable 30-minute intervals.
- **Real-Time Availability**: Booked slots are instantly hidden for subsequent visitors.
- **Intuitive Calendar**: Easy-to-use date selection highlighting only future available dates.
- **Success Loop**: Automatic 5-second countdown to return to the calendar after a successful booking.

## 📁 Repository Structure

```tree
Scheduling System/
├── backend/            # Express API service
│   ├── src/
│   │   ├── modules/    # Feature-based logic (Auth, Availability, Booking, Link)
│   │   ├── core/       # Global error handling and middlewares
│   │   └── config/     # Database and Env configurations
│   └── prisma/         # Database schema and migrations
├── frontend/           # Vite + React application
│   └── src/
│       ├── features/   # Feature-based UI modules
│       ├── components/ # Shared UI components
│       └── lib/        # API client and global utilities
└── requirements.md     # Original project specifications
```

## 🏁 Getting Started

To get the entire system running locally, follow the instructions in the respective directories:

1.  **[Backend Setup](./backend/README.md)**: 
    - Supports **Docker** for instant database initialization.
    - Alternatively supports **Manual Setup** via SQL commands.
    - Handles migrations and API server startup.
2.  **[Frontend Setup](./frontend/README.md)**: 
    - Configure the API endpoint and launch the development server.

---

### 📝 Summary
The system provides an enterprise-grade scheduling workflow with robust validation. It focuses on reducing friction for both the host (easy availability management) and the visitor (clean, distraction-free booking flow).
