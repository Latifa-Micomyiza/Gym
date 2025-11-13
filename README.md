# The Great Warriors Gym Website

A comprehensive, modern gym website built with Next.js and Node.js featuring membership management, trainer profiles, sauna services, massage bookings, and more.

## Features

- 🏋️ **Gym Sections**: Complete illustration of gym sections with equipment details and high-quality images
- 💳 **Membership System**: Monthly membership payment with different plan options
- 👨‍🏫 **Trainer Profiles**: View all trainers with photos, descriptions, specializations, contact info, and working hours
- 🌿 **Herb-Based Sauna**: Information about sauna benefits and after-care services (shower, dressing room, optional scrub massage)
- 🛍️ **Drinks Shop**: Online shop for drinks and supplements
- 📢 **Admin Announcements**: Admin can create and announce gym sessions that notify all logged-in users
- 💆 **Massage Services**: Session-based massage with home service option, masseur profiles and specializations
- 📱 **Responsive Design**: Fully responsive across all screen sizes
- 🔐 **Role-Based Access**: Default users (admin, manager, normal user)

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (can be easily switched to PostgreSQL/MySQL)
- **Authentication**: JWT-based authentication with cookies
- **Payment**: Stripe integration ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Seed the database with default users and sample data:
```bash
npm run db:seed
```

### Default Users

After seeding, you can login with:

- **Admin**: 
  - Email: `admin@gym.com`
  - Password: `admin123`

- **Manager**: 
  - Email: `manager@gym.com`
  - Password: `manager123`

- **User**: 
  - Email: `user@gym.com`
  - Password: `user123`

### Running the Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type Checking

```bash
npm run type-check
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── gym-sections/      # Gym sections page
│   ├── trainers/          # Trainers listing page
│   ├── sessions/          # Gym sessions page
│   ├── sauna/             # Sauna information page
│   ├── massage/           # Massage services page
│   ├── shop/              # Drinks shop page
│   ├── membership/        # Membership plans page
│   ├── admin/             # Admin dashboard
│   ├── profile/           # User profile page
│   ├── notifications/     # Notifications page
│   └── ...
├── components/            # React components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── prisma/                 # Prisma schema and seed
└── ...
```

## Key Features Implementation

### Gym Sections
- Complete equipment catalog with descriptions
- High-quality images for each section
- Interactive modals for detailed equipment information

### Membership System
- Three membership tiers (Monthly, Quarterly, Annual)
- Secure payment processing
- Membership status tracking

### Trainer Profiles
- Detailed trainer information
- Specialization tags
- Contact information
- Working days and hours

### Sauna Services
- Comprehensive health benefits information
- Herb descriptions and benefits
- After-care services (shower, dressing room, scrub massage)

### Massage Services
- Masseur profiles with specializations
- Home service booking option
- Session duration selection
- Price calculation

### Admin Dashboard
- Create and manage gym sessions
- Automatic notifications to all users
- Edit and delete sessions

### Notifications
- Real-time notification polling
- Mark as read functionality
- Session booking notifications

## Environment Variables

Create a `.env` file in the root directory:

```env
JWT_SECRET=your-secret-key-change-in-production
DATABASE_URL="file:./dev.db"
```

For production, use a proper database URL and secure JWT secret.

## Database Schema

The project uses Prisma with SQLite. Key models include:

- User (with roles: ADMIN, MANAGER, USER)
- Membership
- Trainer
- Massageur
- GymSession
- SessionBooking
- MassageBooking
- Product
- Order
- Notification

## Contributing

1. Follow the existing code style
2. Write self-documenting code
3. Handle errors gracefully
4. Test your changes

## License

This project is private and proprietary.

## Notes

- The site uses high-quality images from Unsplash
- All forms include proper validation
- Error handling is implemented throughout
- The design is responsive and visually appealing
- Color scheme is consistent and matching

