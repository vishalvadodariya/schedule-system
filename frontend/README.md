# Scheduling System – Frontend

A premium, interactive user interface for the Scheduling System. It provides a seamless experience for hosts to manage availability and for visitors to book appointments without distractions.

## 🛠 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Vanilla CSS (Custom Glassmorphism design system)
- **Routing**: React Router DOM v6
- **State Management**: React Context + Hooks
- **Tooling**: Axios (Custom HTTP Client)

## 📋 Prerequisites

- **Node.js**: v16.x or higher
- **npm**: Package manager
- **Backend API**: Should be running on its configured port

## ⚙️ Environment Configuration

Create a `.env` file in the root of the `/frontend` directory:

```env
VITE_API_URL=http://localhost:3001
```

## 🚀 Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 🎨 Design Principles

- **Glassmorphism**: Subtle blurs, semi-transparent backgrounds, and vibrant gradients create a premium feel.
- **Dark Mode First**: Optimized for professional environments with a deep slate and blue color palette.
- **Micro-Animations**: Smooth transitions on hover, slide-down notifications, and pulsing states for feedback.
- **Responsive Web Design**: Fully optimized for mobile, tablet, and desktop views with flexible grid layouts.

## 📁 Key Features

- **Dashboard**: Central hub for managing availability and viewing links.
- **Date-Centric Link Generator**: Simple "Card-Grid" UI to create booking links per day.
- **Visitor Booking Flow**: Clean, distraction-free environment with a custom calendar and 30-minute chip selection.
- **Auto-Refresh**: Live updates of availability lists after sorting or new saves.
- **Persistence**: Auth state managed via local storage and context.

## 🧪 Development Scripts

- `npm run dev`: Launches the Vite development server.
- `npm run build`: Generates a production-ready optimized build in the `/dist` folder.
- `npm run preview`: Locally previews the production build.
```
