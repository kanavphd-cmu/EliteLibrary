# Elite Library Website - Replit Configuration

## Overview

Elite Library is a premium co-reading and study space business website built as a single-page application. The site showcases the library's facilities in Jind, India, with features including location information, pricing plans, photo galleries, and contact forms. The application is designed to attract students and professionals seeking a productive study environment with modern amenities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React with TypeScript for type safety and component-based development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (single-page application pattern)

**UI Component System**
- shadcn/ui component library (New York style variant) for consistent, accessible UI components
- Radix UI primitives as the foundation for interactive components
- Tailwind CSS for utility-first styling with custom design system
- CSS variables for theming with light/dark mode support

**Design System**
- Custom color palette: Deep navy blue primary (#220 85% 15%), warm cream secondary, muted gold accents
- Typography: Inter/Poppins from Google Fonts for modern readability
- Responsive grid system with mobile-first approach
- Hover and active state elevation effects using CSS custom properties

**State Management**
- TanStack Query (React Query) for server state management and caching
- React Context for toast notifications and form state
- Local component state using React hooks

**Page Structure (Single-Page Scrollable)**
1. Navigation (fixed header)
2. Hero section with full-viewport background image
3. About section (mission and features)
4. Locations section with Google Maps embed
5. Gallery section with image modal functionality
6. Instagram feed integration
7. Pricing plans in card layout
8. Contact form with validation
9. Footer

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the HTTP server
- Custom middleware for request logging and JSON response capture
- Error handling middleware for centralized error responses

**Development Environment**
- Separate development and production configurations
- Vite middleware integration in development mode
- Static file serving in production
- SSR-ready template rendering setup

**Storage Layer**
- In-memory storage implementation (MemStorage class) as current solution
- Interface-based design (IStorage) allowing easy swapping to persistent storage
- User management capabilities (CRUD operations) prepared for future authentication

### Data Models

**User Schema (Drizzle ORM)**
- PostgreSQL database configuration with Neon serverless driver
- UUID-based primary keys with auto-generation
- Username and password fields with unique constraints
- Schema validation using Zod for type-safe data handling

### External Dependencies

**Third-Party Services**
- **Google Maps**: Embedded for location display and directions (DRDA Market, Jind)
- **Instagram**: Embed script integration for social media feed display
- **Google Fonts**: Inter, Poppins, DM Sans, Architects Daughter, Fira Code, Geist Mono

**Database & ORM**
- Neon Serverless PostgreSQL as the database platform
- Drizzle ORM for type-safe database operations
- Migration support via drizzle-kit

**UI Component Libraries**
- Radix UI: 20+ primitive components (Dialog, Dropdown, Popover, Toast, etc.)
- Embla Carousel for image galleries
- cmdk for command palette functionality
- Lucide React for consistent iconography
- class-variance-authority (CVA) for component variant management

**Form Handling**
- React Hook Form for form state management
- Hookform Resolvers with Zod for schema validation
- Toast notifications for user feedback

**Utility Libraries**
- date-fns for date formatting
- clsx & tailwind-merge for conditional class composition
- nanoid for unique ID generation

**Development Tools**
- Replit-specific plugins: runtime error overlay, cartographer, dev banner
- TypeScript for static type checking
- ESBuild for production bundling
- PostCSS with Autoprefixer for CSS processing

**Session Management**
- connect-pg-simple prepared for PostgreSQL session storage (not yet implemented)

## GitHub Pages Deployment

To publish the static site from this repository without changing the existing folder layout:

1. Open a terminal at the repository root:
   - **In Replit**: click the *Shell* tab and make sure you are in `/home/runner/<project>` (Replit opens here by default).
   - **Locally**: clone/download the repo and open a terminal in the project folder.
2. Install dependencies once with `npm install` (skip if you already ran this).
3. Run `npm run build:pages` from that terminal. This invokes Vite with an overridden output directory so the compiled assets (including `index.html`) land in the top-level `docs/` folder that GitHub Pages can serve.
4. Commit the generated `docs/` contents to the branch you deploy from (usually `main`). GitHub Pages automatically looks for `docs/index.html`, so no manual file shuffling is required.
5. If you still need the Express server build, continue using `npm run build` or `npm run build:full`. Those commands keep emitting the production bundle to `dist/client`, and `server/vite.ts` now serves from that location when you run `npm start`.
