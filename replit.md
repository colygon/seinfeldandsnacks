# Eva's SeinfeldFest Birthday Bash

## Overview

This is a themed birthday party event registration website for "Eva's SeinfeldFest Birthday Bash" - a private speakeasy-style party themed around Seinfeld. The application provides a full-stack solution for event management with a psychedelic sitcom-inspired design. Users can browse event details, view the schedule, and RSVP for the party through an interactive form. The site features sections for event information, episode highlights, activities, menu items, and guest registration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with a simple Switch/Route pattern
- **Styling**: Tailwind CSS with custom Seinfeld-themed color palette and shadcn/ui component library for consistent design
- **UI Components**: Comprehensive set of Radix UI primitives wrapped in custom components for accessibility and consistency
- **State Management**: TanStack Query (React Query) for server state management with optimistic updates and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js for the web server
- **Language**: TypeScript throughout for type safety and better developer experience
- **API Design**: RESTful API endpoints with proper HTTP status codes and error handling
- **Data Storage**: In-memory storage implementation with interface-based design for easy swapping to persistent storage
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Development**: Custom Vite integration for seamless development experience

### Database Schema
The application uses Drizzle ORM with PostgreSQL schema definition:
- **Users Table**: Basic user authentication structure (id, username, password)
- **RSVPs Table**: Event registration data (id, name, email, plus_one_name, dietary_requirements, created_at)
- **Schema Validation**: Drizzle-Zod integration for automatic TypeScript type generation and runtime validation

### Data Flow Patterns
- **Shared Schema**: Common type definitions between client and server in `/shared` directory
- **API Layer**: Centralized API request handling with error management and authentication support
- **State Management**: React Query for caching, synchronization, and optimistic updates
- **Form State**: React Hook Form for local form state with server-side validation feedback

### Development Workflow
- **Monorepo Structure**: Single repository with client, server, and shared code organization
- **Hot Reloading**: Vite development server with Express middleware integration
- **TypeScript**: Strict type checking across the entire stack
- **Path Aliases**: Configured aliases for clean imports (`@/`, `@shared/`)

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Neon database connection for PostgreSQL
- **drizzle-orm**: Type-safe ORM with PostgreSQL support
- **drizzle-kit**: Database migration and schema management tools

### UI and Styling
- **@radix-ui/***: Complete set of accessible UI primitives (dialogs, dropdowns, forms, etc.)
- **tailwindcss**: Utility-first CSS framework with custom design system
- **class-variance-authority**: Type-safe variant handling for component styling
- **lucide-react**: Modern icon library for consistent iconography

### State Management and Forms
- **@tanstack/react-query**: Powerful data synchronization for server state
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Integration layer for Zod validation
- **zod**: TypeScript-first schema validation

### Development Tools
- **vite**: Next-generation frontend tooling
- **tsx**: TypeScript execution engine for Node.js
- **wouter**: Lightweight router for React applications
- **@replit/vite-plugin-runtime-error-modal**: Development error handling