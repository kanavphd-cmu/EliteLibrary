# Elite Library Website

## Overview

Elite Library is a premium co-reading space business operating in Jind, India. This project is a single-page marketing website designed to showcase the library's facilities, locations, pricing, and allow potential customers to learn about and contact the business. The website features a modern, scrollable design inspired by premium co-working spaces, emphasizing comfort, professionalism, and community atmosphere.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing - a lightweight alternative to React Router. Currently implements a simple two-route structure (Home page and 404 page).

**UI Component Library**: shadcn/ui (New York style variant) - A collection of re-usable components built with Radix UI primitives and styled with Tailwind CSS. The project includes an extensive set of pre-configured components (accordion, alert, button, card, dialog, form, input, toast, etc.).

**Styling**: Tailwind CSS with custom design tokens defined in CSS variables. The design system includes:
- Custom color palette (primary: deep navy blue, secondary: warm cream, accent: muted gold)
- Responsive breakpoints
- Custom elevation utilities (hover-elevate, active-elevate-2)
- Dark mode support via class-based theming

**State Management**: 
- TanStack Query (React Query) v5 for server state management
- React Hook Form with Zod resolvers for form validation
- Local component state using React hooks

**Single-Page Layout**: The home page is organized into scrollable sections:
1. Hero section with full-screen background image
2. About section with feature cards
3. Locations section with Google Maps embed
4. Gallery section with image modal
5. Instagram integration section
6. Pricing section with plan cards
7. Contact form section
8. Footer

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Build Configuration**: 
- Client code bundled with Vite
- Server code bundled with esbuild for production
- Development uses tsx for TypeScript execution

**API Structure**: Currently minimal - the routes file (`server/routes.ts`) is set up but contains no implemented endpoints. The architecture supports RESTful API endpoints with the `/api` prefix.

**Session Management**: Infrastructure exists for PostgreSQL-based session storage using `connect-pg-simple`, though session functionality is not yet implemented.

**Development Features**:
- Request logging middleware for API calls
- Vite middleware integration for HMR in development
- Custom error handling middleware
- Replit-specific plugins for development (cartographer, dev banner, runtime error overlay)

### Data Storage Solutions

**Database**: PostgreSQL via Neon serverless driver (`@neondatabase/serverless`).

**ORM**: Drizzle ORM v0.39 with:
- Schema defined in `shared/schema.ts`
- Migrations output to `./migrations` directory
- Zod integration for schema validation

**Current Schema**: 
- Single `users` table with fields: id (UUID), username (unique text), password (text)
- Schema uses `createInsertSchema` from drizzle-zod for type-safe insertions

**Storage Abstraction**: The project implements a storage interface pattern:
- `IStorage` interface defines CRUD operations
- `MemStorage` class provides in-memory implementation (currently active)
- Designed to be swapped with database-backed implementation

**Rationale**: The storage abstraction allows development to proceed without database setup, with easy migration to persistent storage later. The interface pattern ensures consistent API regardless of underlying storage mechanism.

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, label, popover, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip)
- Embla Carousel for image galleries
- cmdk for command palette components
- Lucide React for icons

**Form Management**:
- React Hook Form for form state
- @hookform/resolvers for validation integration
- Zod for schema validation

**Date Handling**: date-fns v3 for date manipulation and formatting.

**Styling Utilities**:
- class-variance-authority (cva) for component variant management
- clsx and tailwind-merge for conditional class composition

**Development Tools**:
- Replit-specific plugins (@replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner, @replit/vite-plugin-runtime-error-modal)
- PostCSS with Tailwind and Autoprefixer

**Assets**: Static images stored in `attached_assets` directory, imported directly into components using Vite's asset handling.

**Third-Party Integrations**:
- Google Maps embed for location display
- Instagram embed script for social media integration (loaded dynamically in Instagram component)
- Google Fonts (Inter, Poppins, Architects Daughter, DM Sans, Fira Code, Geist Mono, etc.)

**Design Guidelines**: Project includes a `design_guidelines.md` file documenting the design system, color palette, typography, layout patterns, and section structure - serving as a reference for maintaining design consistency.