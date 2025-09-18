# The Sewing Corner — Premium Tailoring & Alterations

A comprehensive MERN stack web application for The Sewing Corner, featuring a modern React frontend with TypeScript, Express backend with MongoDB, and advanced features for a premium tailoring business.

## ✨ Features

### 🏪 Business Features
- **Complete Branch Network**: 9 locations across Dubai and Abu Dhabi with contact details
- **Service Catalog**: Comprehensive tailoring and alteration services
- **Gallery Showcase**: 12 detailed project showcases with before/after images
- **Booking System**: Integrated appointment booking with stepper interface
- **Real-time Chat**: Customer support chat widget
- **Blog Section**: Sewing tips, fashion advice, and company news

### 🛠️ Technical Features
- **Modern UI/UX**: Responsive design with animations and smooth transitions
- **Advanced Search**: Filter services by price, location, and category
- **Contact Forms**: Validation and email integration
- **Notification System**: Toast notifications for user actions
- **SEO Optimized**: Meta tags, structured data, and prerendered pages
- **Production Ready**: Environment configurations and build optimization

### 🎨 Gallery Highlights
- **Evening Wear**: Elegant gowns and formal attire
- **Bridal Collection**: Wedding dresses and groom suits
- **Business Formal**: Corporate uniforms and executive wear
- **Home Decor**: Custom curtains and upholstery
- **Restoration**: Vintage clothing repair and modernization
- **Accessories**: Handbag restoration and custom pieces

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. **Clone and install dependencies:**
```bash
cd project
npm install
cd server
npm install
cd ..
```

2. **Environment Setup:**
```bash
# Copy environment files
cp server/.env.example server/.env.development
cp .env.production .env.production
```

3. **Configure Environment Variables:**
```bash
# server/.env.development
MONGO_URI=mongodb://localhost:27017/sewingcorner
JWT_SECRET=your_jwt_secret_here
PORT=5000

# .env.production
VITE_API_BASE_URL=https://your-api-domain.com
```

4. **Start Development Servers:**
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd server && npm run dev
```

5. **Seed Database (Optional):**
```bash
cd server
npm run seed
```

Visit `http://localhost:5173` to see the application.

## 📁 Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── Layout/          # Header, Footer
│   │   ├── Portfolio/       # Gallery components
│   │   ├── Services/        # Service-related components
│   │   ├── Booking/         # Booking stepper
│   │   ├── Branches/        # Branch map and info
│   │   └── Common/          # Shared components
│   ├── pages/
│   │   ├── Gallery.tsx      # Main gallery page
│   │   ├── GalleryDetail.tsx # Individual project details
│   │   ├── Services.tsx     # Service catalog
│   │   ├── Branches.tsx     # Branch network
│   │   └── ...              # Other pages
│   ├── lib/                 # Utilities and API clients
│   └── hooks/               # Custom React hooks
├── server/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API endpoints
│   │   ├── controllers/     # Business logic
│   │   └── middleware/      # Auth, validation
│   └── ...                  # Server config
└── public/
    └── images/              # Gallery and UI images
```

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **React Hook Form** for forms
- **React Hot Toast** for notifications

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

### Development Tools
- **ESLint** for code linting
- **TypeScript** for type safety
- **Vite** for fast development
- **npm scripts** for automation

## 🎯 Key Routes

- `/` - Home page with hero and services preview
- `/gallery` - Portfolio showcase with 12 detailed projects
- `/gallery/:id` - Individual project details with gallery
- `/services` - Service catalog with advanced filters
- `/branches` - Complete branch network across UAE
- `/book` - Appointment booking system
- `/contact` - Contact form with validation
- `/blog` - Articles and sewing tips

## 🚀 Build & Deploy

### Production Build
```bash
# Build with prerendering for SEO
npm run prerender

# Preview production build
npm run preview
```

### Deployment Options
- **Static Site**: Deploy `dist/` to Netlify, Vercel, or GitHub Pages
- **Full Stack**: Deploy frontend and backend separately
- **Docker**: Containerized deployment available

## 📊 Gallery Statistics

- **12 Showcase Projects**: From bridal gowns to corporate uniforms
- **9 Branch Locations**: Complete UAE coverage
- **15+ Service Categories**: Comprehensive tailoring services
- **Responsive Design**: Optimized for all devices
- **SEO Optimized**: Meta tags and structured data
- **Performance Focused**: Fast loading and smooth interactions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is private and proprietary to The Sewing Corner.

## 📞 Support

For support or questions, contact us through the website or visit any of our 9 locations across Dubai and Abu Dhabi.
