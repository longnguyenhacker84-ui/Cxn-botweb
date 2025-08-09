# CxN Store - Gaming Solutions Platform

## Overview

CxN Store is a Vietnamese gaming services e-commerce platform that provides cheat tools, Discord bots, and gaming solutions. The application is built as a full-stack web application with React frontend, Express backend, and PostgreSQL database. The platform features user authentication, product catalog management, shopping cart functionality, and order processing with a focus on gaming-related services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA**: Built with Vite for fast development and hot module replacement
- **Component Library**: ShadCN UI components with Radix UI primitives for accessible, customizable interface elements
- **Styling**: Tailwind CSS with custom CSS variables for theming, dark mode support
- **State Management**: React Context API for authentication and cart state, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **UI Patterns**: Glass morphism design with galaxy/space theme, responsive layout with mobile-first approach

### Backend Architecture
- **Node.js/Express**: RESTful API server with middleware for logging, error handling, and CORS
- **Session Management**: Express sessions with MemoryStore for user authentication
- **Password Security**: Bcrypt for secure password hashing
- **API Structure**: Organized routes for authentication (`/api/auth`), products (`/api/products`), and orders (`/api/orders`)
- **Development Setup**: Vite middleware integration for seamless full-stack development

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: 
  - Users table with balance tracking and admin roles
  - Products table with JSON fields for features and pricing tiers
  - Orders table with JSON items storage and status tracking
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Migrations**: Drizzle Kit for schema management and migrations

### Authentication & Authorization
- **Session-Based Auth**: Express sessions with secure cookies
- **Password Security**: Bcrypt hashing with salt rounds
- **User Roles**: Admin flag support for privileged operations
- **Protected Routes**: Session validation middleware for authenticated endpoints

## External Dependencies

- **Database**: Neon Database (PostgreSQL serverless)
- **UI Components**: Radix UI primitives for accessible components
- **Icons**: Font Awesome for comprehensive icon library
- **Fonts**: Google Fonts (Inter) for modern typography
- **Development Tools**: 
  - Replit integration for cloud development
  - TypeScript for type safety
  - ESBuild for production bundling
- **Payment Integration**: Ready for payment method integration (structure exists but not implemented)
- **Asset Management**: Support for attached assets and static file serving