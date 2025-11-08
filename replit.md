# TravelAI - AI-Powered Travel Planning SaaS

## Overview
TravelAI is a full-stack travel planning application that uses AI to generate personalized day-wise itineraries with activities, costs, and weather information. The app features user authentication, trip management, and Stripe payment simulation.

## Tech Stack
- **Frontend**: React, TypeScript, TailwindCSS, shadcn/ui, Wouter (routing), TanStack Query
- **Backend**: Express.js, TypeScript
- **Database**: PostgreSQL (Neon)
- **AI**: OpenAI GPT-4 for itinerary generation
- **Authentication**: Replit Auth (OAuth with Google)
- **Payments**: Stripe (test mode)

## Key Features

### 1. Authentication
- Replit Auth integration with Google OAuth
- Session-based authentication using PostgreSQL sessions
- Protected routes requiring authentication
- User profile display with avatar

### 2. Trip Planning
- AI-powered itinerary generation using OpenAI
- Structured output with day-by-day activities
- Budget-based planning
- Travel preferences selection (Adventure, Cultural Sites, Food & Dining, etc.)
- Custom notes for personalized planning

### 3. Trip Management
- Create, read, update, and delete trips
- Trip statuses: draft, booked, upcoming, completed
- Dashboard with statistics (Total Trips, Total Spent, Upcoming Trips, Completed Trips)
- Filter trips by status
- View detailed itineraries

### 4. Payment Integration
- Stripe payment intent creation for trip bookings
- Booking confirmation after successful payment
- Unique booking reference generation
- Test mode for simulation

## Database Schema

### users
- id (varchar, primary key, UUID)
- email (varchar, unique)
- firstName (varchar)
- lastName (varchar)
- profileImageUrl (varchar)
- createdAt (timestamp)
- updatedAt (timestamp)

### trips
- id (varchar, primary key, UUID)
- userId (varchar, foreign key to users)
- destination (text)
- startDate (text)
- endDate (text)
- budget (integer)
- travelers (integer)
- preferences (text array)
- status (text): draft, booked, upcoming, completed
- itinerary (jsonb): AI-generated itinerary data
- totalCost (integer)
- imageUrl (text)
- bookingReference (varchar)
- paymentStatus (text): pending, paid, failed
- stripePaymentIntentId (varchar)
- createdAt (timestamp)
- updatedAt (timestamp)

### sessions
- sid (varchar, primary key)
- sess (jsonb)
- expire (timestamp)

## API Endpoints

### Authentication
- GET /api/auth/user - Get current authenticated user
- GET /api/login - Initiate Replit Auth login
- GET /api/logout - Logout user

### Trips
- POST /api/trips/generate - Generate AI itinerary (requires auth)
- POST /api/trips - Create trip (requires auth)
- GET /api/trips - List user's trips (requires auth)
- GET /api/trips/:id - Get single trip (requires auth + ownership check)
- PATCH /api/trips/:id - Update trip (requires auth + ownership check)
- DELETE /api/trips/:id - Delete trip (requires auth + ownership check)

### Payments
- POST /api/create-payment-intent - Create Stripe payment intent (requires auth)
- POST /api/confirm-booking - Confirm booking after payment (requires auth)

## Security Features
- Authentication middleware on all trip routes
- Ownership validation on trip detail/update/delete operations
- CSRF protection via Replit Auth
- Session management with PostgreSQL
- API key security (OpenAI, Stripe keys in environment variables)

## Frontend Pages

### Landing Page (/)
- Hero section with travel imagery
- Call-to-action for trip planning
- Shown only to non-authenticated users

### Dashboard (/dashboard)
- Statistics cards
- Trip list with filters
- Empty state for new users
- Requires authentication

### Plan Trip (/plan)
- Trip planning form
- AI itinerary generation
- Loading states during AI generation
- Error handling with toast notifications
- Requires authentication

### Itinerary Page (/itinerary/:id)
- Detailed trip view
- Day-by-day itinerary display
- Booking functionality
- Requires authentication and ownership

## Environment Variables
- DATABASE_URL - PostgreSQL connection string
- OPENAI_API_KEY - OpenAI API key for itinerary generation
- STRIPE_SECRET_KEY - Stripe secret key (test mode)
- VITE_STRIPE_PUBLIC_KEY - Stripe publishable key (test mode)
- SESSION_SECRET - Session encryption secret

## Recent Changes
- Added Replit Auth integration with session management
- Implemented ownership checks on trip operations
- Fixed schema validation for trip creation
- Added proper error handling in frontend mutations
- Connected all pages to backend APIs with React Query
