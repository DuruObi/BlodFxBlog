# Overview

BlodFx is a comprehensive affiliate marketing blog designed to provide guides, tutorials, and trend insights for 2025 and beyond. Built with a futuristic AI/Web3 inspired theme, it combines sleek design with modern web technologies to create an engaging user experience. The application follows a pillar + cluster content strategy for SEO optimization and features user authentication, newsletter subscriptions, and responsive design across all devices.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for type-safe development
- **Vite** as the build tool and development server for fast compilation
- **Wouter** for lightweight client-side routing
- **Tailwind CSS** for utility-first styling with custom theming
- **shadcn/ui** component library built on Radix UI primitives for consistent, accessible UI components
- **TanStack Query** for server state management, caching, and data fetching
- **React Hook Form** with Zod validation for form handling

## Backend Architecture
- **Express.js** server with TypeScript for API endpoints
- **Drizzle ORM** for type-safe database operations with PostgreSQL
- **In-memory storage fallback** for development with seeded blog post data
- RESTful API design with endpoints for blog posts and newsletter subscriptions
- Middleware for request logging and error handling

## Data Storage
- **PostgreSQL** database configured via Drizzle with schema definitions
- **Neon Database** as the serverless PostgreSQL provider
- Three main entities: Users, Blog Posts, and Newsletter subscriptions
- UUID primary keys with automatic generation
- Timestamp tracking for creation and publication dates

## Authentication & Authorization
- User registration and login system with hashed password storage
- Session-based authentication (prepared for implementation)
- Form validation using Zod schemas for email, username, and password requirements
- Protected routes structure ready for implementation

## Content Management
- Blog post system with pillar/cluster content strategy
- Rich content support with title, slug, excerpt, content, author, and category fields
- Image URL storage for featured images
- Read time calculation and publication status tracking
- SEO-optimized slugs for URL structure

## Styling & Design System
- Dark theme with neon blue and purple gradient color scheme
- Glassmorphism effects with backdrop blur and transparency
- Custom CSS variables for consistent theming
- Responsive design with mobile-first approach
- Custom animations and hover effects for enhanced user experience

## Development & Build Process
- ESBuild for production bundling with Node.js target
- Development hot reload with Vite middleware integration
- TypeScript compilation with strict mode enabled
- Path mapping for clean imports (@/, @shared/, @assets/)
- Environment-based configuration for development vs production

# External Dependencies

## Database & ORM
- **@neondatabase/serverless** - Serverless PostgreSQL database connection
- **drizzle-orm** - Type-safe ORM for database operations
- **drizzle-kit** - Database migration and schema management tools

## UI & Components
- **@radix-ui/react-*** - Comprehensive set of accessible UI primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Utility for creating variant-based component APIs
- **lucide-react** - Icon library for consistent iconography

## Data Fetching & Forms
- **@tanstack/react-query** - Server state management and caching
- **@hookform/resolvers** - Form validation resolver for React Hook Form
- **zod** - TypeScript-first schema validation

## Development Tools
- **vite** - Fast build tool and development server
- **@vitejs/plugin-react** - React plugin for Vite
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Replit-specific development enhancements

## Utility Libraries
- **date-fns** - Date manipulation and formatting
- **clsx** - Conditional className utility
- **nanoid** - URL-safe unique string ID generator

## Session Management
- **connect-pg-simple** - PostgreSQL session store for Express sessions (prepared for implementation)