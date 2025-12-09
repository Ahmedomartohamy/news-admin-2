# 📰 News Admin Dashboard

A modern, feature-rich admin dashboard for managing a news platform. Built with React, TypeScript, and Vite for optimal performance and developer experience.

## ✨ Features

- **📊 Dashboard** - Overview of key metrics and statistics
- **📝 Articles Management** - Create, edit, and manage news articles
- **📁 Categories** - Organize content with categories
- **🏷️ Tags** - Add and manage tags for articles
- **💬 Comments** - Moderate and manage user comments
- **🖼️ Media Library** - Upload and manage media files
- **👥 User Management** - Admin-only user management
- **🔐 Authentication** - Secure login with profile management
- **🔒 Protected Routes** - Role-based access control

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 18](https://react.dev/) | UI Framework |
| [TypeScript](https://www.typescriptlang.org/) | Type Safety |
| [Vite](https://vitejs.dev/) | Build Tool |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [React Router v7](https://reactrouter.com/) | Routing |
| [TanStack Query](https://tanstack.com/query) | Data Fetching |
| [Zustand](https://zustand-demo.pmnd.rs/) | State Management |
| [React Hook Form](https://react-hook-form.com/) | Form Handling |
| [Zod](https://zod.dev/) | Schema Validation |
| [Supabase](https://supabase.com/) | Backend Services |
| [Axios](https://axios-http.com/) | HTTP Client |
| [Lucide React](https://lucide.dev/) | Icons |
| [Sonner](https://sonner.emilkowal.ski/) | Toast Notifications |

## 📁 Project Structure

```
src/
├── api/              # API service layer
├── components/       # Reusable UI components
│   └── ui/           # Base UI components
├── features/         # Feature-based modules
│   ├── articles/     # Article management
│   ├── auth/         # Authentication
│   ├── categories/   # Category management
│   ├── comments/     # Comment moderation
│   ├── dashboard/    # Dashboard overview
│   ├── media/        # Media library
│   ├── tags/         # Tag management
│   └── users/        # User management
├── layouts/          # Layout components
├── router/           # Route configuration
├── store/            # Zustand state stores
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd news-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=your_api_url
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## 🔐 Authentication

The dashboard uses role-based authentication:

- **Admin** - Full access to all features including user management
- **Editor** - Access to content management features

## 📄 License

This project is private and proprietary.

---

Made with ❤️ using React & TypeScript
