# Inventory Management System

A multi-tenant inventory management application built with Next.js, TypeScript, PostgreSQL, and Supabase.

The application allows companies to manage products, track stock movements, and control access through role-based permissions.

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, Server Actions
- **Database:** PostgreSQL, Drizzle ORM
- **Authentication:** Supabase Auth
- **Validation:** Zod
- **Forms:** React Hook Form
- **Image Storage:** Cloudinary
- **Testing:** Vitest
- **Package Manager:** pnpm

## Features

### Authentication and Authorization

- User registration and login
- Supabase authentication
- Role-based access control
- Admin, staff, and viewer roles
- Company-level data isolation

### Product Management

- Create, read, update, and delete products
- Product validation
- Product image uploads
- Multiple product images
- Primary image selection
- Product search and pagination

### Inventory Management

- Add stock (IN)
- Remove stock (OUT)
- Track inventory movements
- View product movement history
- Validate stock movement quantities

### Additional Features

- Dashboard interface
- Barcode scanning and manual barcode lookup

## Architecture

The application separates request handling, validation, business logic, and database operations.

### API Request Flow

Client  
→ Next.js API Route  
→ Authentication and Authorization  
→ Zod Validation  
→ Service Layer  
→ Drizzle ORM  
→ PostgreSQL

Server Actions are also used for operations such as product deletion.

### Security

- Authentication is verified on the server.
- User roles determine which operations are permitted.
- Company ownership is obtained from the authenticated user's profile, not trusted from client input.
- Database queries are scoped to the user's company.
- Incoming data is validated using Zod before processing.

## Testing

The project uses Vitest for automated unit and API testing.

**Current test results: 60 passing tests across 6 test files.**

Coverage includes:

- Product creation validation and API behavior
- Product update validation and API behavior
- Product deletion through a Server Action
- Stock IN/OUT API behavior
- Authentication and authorization scenarios
- Registration API behavior

Database dependencies are mocked in automated tests. Real database integration tests have not yet been implemented.

Manual testing has also been performed on the main application workflows.

End-to-end testing with Playwright is not currently implemented.

Run the test suite:

```bash
pnpm test
```

## Local Setup

### Requirements

- Node.js
- pnpm
- Supabase project
- Cloudinary account

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
```

Install dependencies:

```bash
pnpm install
```

Create your local environment file using `.env.example` as a reference:

```bash
cp .env.example .env.local
```

Configure the required environment variables.

The project uses two PostgreSQL connection variables:

- `DIRECT_URL`: Used by Drizzle configuration and database migration scripts.
- `DATABASE_URL`: Used for the application runtime database connection.

Supabase credentials are required for authentication, and Cloudinary credentials are required for product image uploads.

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Screenshots

### Dashboard

![Dashboard](./docs-final/images/dashboard.png)

### Product Details

![Product Details](./docs-final/images/details.png)

### Create Product

![Create Product](./docs-final/images/create.png)

## Deployment

**Live application:** <!-- TODO: Add your Vercel deployment URL. -->

**Source code:** <!-- TODO: Add your GitHub repository URL. -->
