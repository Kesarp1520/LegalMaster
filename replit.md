# Overview

Legal Master is a React-based legal document simplification platform that leverages AI (Google Gemini) to transform complex legal jargon into plain English. The application features document upload/text input for simplification, a comprehensive laws database with search functionality, and AI-powered explanations of legal terms and concepts.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **UI Components**: Radix UI primitives wrapped in custom components for accessibility

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **File Upload**: Multer middleware for document processing
- **Document Processing**: Custom service for extracting text from uploaded files
- **Error Handling**: Centralized error middleware with structured responses

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Shared TypeScript schemas between client and server
- **Tables**: Users, documents, and laws with proper relationships
- **In-Memory Fallback**: Memory storage implementation for development/testing

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)
- **User System**: Basic username/password authentication
- **Document Ownership**: User-scoped document storage and retrieval

## External Service Integrations
- **AI Provider**: Google Gemini API for document simplification and legal explanations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Development Tools**: Replit-specific plugins for development environment

## Key Design Patterns
- **Shared Schema**: Common TypeScript definitions between frontend and backend
- **Service Layer**: Dedicated services for Gemini AI operations and document processing
- **Component Composition**: Reusable UI components with consistent prop interfaces
- **Type Safety**: Full TypeScript coverage with strict configuration
- **Error Boundaries**: Graceful error handling with user-friendly messages

# External Dependencies

## Core Technologies
- **React**: Frontend framework with hooks and context
- **Express.js**: Backend web framework
- **TypeScript**: Type safety across the entire stack
- **Vite**: Fast build tool and development server

## Database & ORM
- **PostgreSQL**: Primary database (via Neon serverless)
- **Drizzle ORM**: Type-safe database operations
- **Drizzle Kit**: Database schema management and migrations

## AI Integration
- **Google Gemini API**: Large language model for text simplification and explanations
- **@google/genai**: Official Google AI client library

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library
- **Radix UI**: Accessible UI primitives
- **Lucide React**: Icon library

## Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution for development
- **PostCSS**: CSS processing with Tailwind
- **Replit Plugins**: Development environment enhancements

## Form & Validation
- **React Hook Form**: Performant form library
- **Zod**: Schema validation library
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## File Processing
- **Multer**: File upload middleware
- **Buffer**: Built-in Node.js for file handling

## HTTP & State Management
- **TanStack React Query**: Server state management and caching
- **Fetch API**: HTTP client for API requests
- **Wouter**: Lightweight routing library