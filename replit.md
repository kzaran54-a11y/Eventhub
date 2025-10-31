# EventHub - Event Discovery Platform

## Overview

EventHub is a visually immersive event discovery and booking platform that helps users find, book, and attend events. The platform features a discovery-first interface with card-based layouts, category filtering, and social engagement patterns. It draws design inspiration from Airbnb's discovery interface, Spotify's content organization, Instagram's image-first presentation, and Linear's clean typography.

The application provides event browsing, detailed event pages with ticket purchasing, event creation capabilities, and a responsive design that works across all device sizes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router. Routes include:
- Home page (`/`) - Hero section, featured events, categories, and testimonials
- Discovery page (`/discover`) - Event browsing with search and category filtering
- Event detail page (`/events/:id`) - Individual event information and ticket booking
- Create event page (`/create`) - Event creation form for organizers

**State Management**: TanStack Query (React Query) for server state management, with custom query client configuration for API requests and caching strategies.

**UI Component Library**: Shadcn UI components (Radix UI primitives) with custom styling. The component system uses:
- Radix UI for accessible, unstyled component primitives
- Custom Tailwind CSS styling following a "New York" variant
- Class Variance Authority (CVA) for component variant management
- Design tokens for consistent spacing, colors, and typography

**Styling System**: 
- Tailwind CSS with custom configuration
- CSS variables for theme colors supporting light/dark modes
- Custom font stack: Inter (headings/UI) and Manrope (body text) from Google Fonts
- Responsive breakpoints following Tailwind defaults
- Hover and active elevation states for interactive elements

**Form Handling**: React Hook Form with Zod schema validation for type-safe form submissions.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API with CRUD operations for:
- Events (GET, POST, PUT, DELETE)
- Ticket types associated with events
- Bookings for event attendance
- Search and filtering capabilities

**Data Layer**: 
- In-memory storage implementation (`MemStorage`) for development
- Interface-based design (`IStorage`) allows easy swap to database implementation
- Drizzle ORM configured for PostgreSQL (via Neon serverless driver)

**Development Setup**: Vite middleware integration for hot module replacement during development, with separate production build process.

### Database Schema

**Users Table**:
- Stores user accounts with username, email, password, and name
- UUID primary keys

**Events Table**:
- Event details including title, description, category, images
- Venue and address information
- Start/end date timestamps
- Organizer information
- Status and attendee count tracking

**Ticket Types Table**:
- Multiple ticket tiers per event (e.g., General Admission, VIP)
- Pricing and quantity management
- Associated with events via foreign key

**Bookings Table**:
- Links users/attendees to events
- Tracks ticket quantities and total amounts
- Stores attendee contact information
- Payment status tracking

**ORM**: Drizzle ORM with schema definitions in TypeScript, providing type-safe database queries and migrations.

### Design System

**Typography**:
- Primary font: Inter (weights 400, 500, 600, 700)
- Secondary font: Manrope (weights 400, 500, 600)
- Scale from text-xs to text-7xl for hierarchical content

**Color System**:
- CSS custom properties for theme colors
- Support for light and dark modes via class toggling
- Semantic color tokens (primary, secondary, destructive, muted, accent)
- Border and elevation utilities for depth

**Layout Patterns**:
- Container-based layouts with max-width constraints
- Grid systems for event cards (responsive 1-4 columns)
- Consistent spacing using Tailwind's spacing scale
- Full-width hero sections with overlay gradients

### Code Organization

**Monorepo Structure**:
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and schemas (Drizzle/Zod)
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**Component Architecture**:
- Reusable UI components in `/client/src/components`
- Page-level components in `/client/src/pages`
- Example components for documentation/testing
- Separation of business logic (hooks) from presentation

## External Dependencies

**Frontend Libraries**:
- **React 18** - UI framework
- **TanStack Query** - Server state management and caching
- **Wouter** - Lightweight client-side routing
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Radix UI** - Accessible component primitives (20+ components)
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **date-fns** - Date formatting and manipulation
- **Embla Carousel** - Touch-friendly carousels

**Backend Libraries**:
- **Express** - Web application framework
- **Drizzle ORM** - Type-safe database toolkit
- **@neondatabase/serverless** - PostgreSQL database driver for Neon
- **connect-pg-simple** - PostgreSQL session store for Express
- **Drizzle Zod** - Integration between Drizzle schemas and Zod validation

**Build Tools**:
- **Vite** - Frontend build tool and dev server
- **TypeScript** - Type safety across the stack
- **esbuild** - Fast JavaScript bundler for production builds
- **tsx** - TypeScript execution for development server
- **PostCSS** with Autoprefixer - CSS processing

**Development Tools**:
- **@replit/vite-plugin-runtime-error-modal** - Error overlay during development
- **@replit/vite-plugin-cartographer** - Development tooling (conditional)
- **@replit/vite-plugin-dev-banner** - Development banner (conditional)

**Database**:
- **PostgreSQL** via Neon serverless driver - Primary database (configured but can use in-memory storage)
- **Drizzle Kit** - Database migrations and schema management

**Assets**:
- Pre-generated images stored in `/attached_assets/generated_images/` for categories, events, testimonials, and hero sections
- Category-specific placeholder images for Music, Business, Food, Arts, Sports, and Tech events