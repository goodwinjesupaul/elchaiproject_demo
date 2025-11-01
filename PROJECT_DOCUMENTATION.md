# Universe Eye - NFT & Metaverse Platform

## 🎯 Project Overview

**Universe Eye** is a comprehensive full-stack web platform for exploring, trading, and managing NFTs (Non-Fungible Tokens) and Metaverse assets. Built with modern web technologies, it provides users with an intuitive interface to discover collections, track trends, and interact with blockchain-based digital assets.

### Key Features

#### 🌐 NFT Marketplace Exploration
- **Live NFT Data Integration**: Real-time data from Moralis API
- **Trending Collections**: Discover hot collections with dynamic visualizations
- **Featured Items**: Curated selection of premium NFTs
- **Weekly Top Sales**: Track highest volume sales with rotating carousels
- **Advanced Search & Filters**: Filter by categories, chains, and collections
- **OpenSea Integration**: Direct links to OpenSea for seamless browsing

#### 🏙️ Metaverse Exploration
- **Virtual Worlds Discovery**: Browse metaverse platforms and experiences
- **Category-Based Navigation**: Explore by metaverse types and categories
- **Interactive Details**: In-depth information about metaverse assets

#### 📱 User Features
- **Multi-language Support**: Built-in internationalization (i18n)
- **Responsive Design**: Mobile-first, fully responsive layouts
- **Real-time Updates**: Live data fetching with graceful fallbacks
- **Dynamic UI**: Color-coded backgrounds based on trending assets
- **Performance Optimized**: Server-side rendering with Next.js 15

---

## 🏗️ Architecture

### Technology Stack

#### Frontend
- **Framework**: Next.js 15.3.5 (App Router)
- **UI Library**: React 19.0.0
- **Styling**: Tailwind CSS 4
- **State Management**: React Context + Hooks
- **Animations**: Custom CSS transitions + React Slick
- **API Integration**: Moralis API for live NFT data
- **Image Optimization**: Next.js Image component with lazy loading
- **Internationalization**: Custom i18n implementation

#### Backend
- **Framework**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Passport.js + JWT
- **Authorization**: CASL (role-based access control)
- **File Storage**: AWS S3 / DigitalOcean Spaces
- **Caching**: Redis
- **Queue Management**: BullMQ
- **Email**: SendGrid + Nodemailer
- **Session Management**: Express Session with MongoStore

#### DevOps & Infrastructure
- **Version Control**: Git
- **Deployment**: Vercel (Frontend) + EC2 (Backend)
- **Reverse Proxy**: Nginx
- **Database**: MongoDB Atlas
- **Cache**: Redis (separate instance)
- **CDN**: CloudFront / S3

### Project Structure

```
theuniverseye/
├── front-end/                    # Next.js frontend application
│   ├── app/
│   │   ├── [lang]/              # Internationalized routes
│   │   │   ├── components/      # Reusable UI components
│   │   │   ├── explore-nft/     # NFT exploration features
│   │   │   │   ├── components/  # NFT-specific components
│   │   │   │   ├── hooks/       # Custom React hooks
│   │   │   │   ├── services/    # API service layers
│   │   │   │   └── page.jsx     # Main NFT page
│   │   │   ├── explore-metaverse/ # Metaverse exploration
│   │   │   ├── blogs/           # Blog system
│   │   │   ├── about-us/        # About page
│   │   │   ├── contact-us/      # Contact page
│   │   │   └── layout.js        # Root layout
│   │   ├── fonts/               # Custom font files
│   │   ├── globals.css          # Global styles
│   │   └── layout.js            # App-level layout
│   ├── dictionaries/            # i18n translations
│   ├── public/                  # Static assets
│   └── env-template.txt         # Environment template
│
├── back-end/                     # Express.js backend API
│   ├── config/                   # Configuration files
│   │   ├── mongoose.js          # Database connection
│   │   ├── passport.js          # Auth configuration
│   │   ├── redis.js             # Cache configuration
│   │   └── multer.js            # File upload config
│   ├── controllers/              # Business logic
│   │   ├── NftController.js     # NFT operations
│   │   ├── MetaverseController.js # Metaverse operations
│   │   ├── BlogPostController.js  # Blog operations
│   │   ├── authController.js    # Authentication
│   │   └── userController.js    # User management
│   ├── models/                   # Database schemas
│   ├── routes/                   # API routes
│   ├── middleware/               # Custom middleware
│   │   ├── auth.js              # Auth middleware
│   │   ├── caslAuth.js          # Permission checks
│   │   └── errorHandler.js      # Error handling
│   ├── services/                 # External services
│   ├── validators/               # Input validation
│   ├── utils/                    # Helper functions
│   ├── workers/                  # Background jobs
│   └── app.js                    # Express app entry
│
└── docs/                         # Documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18+ or v20+
- **npm**: v9+ or **yarn**: v1.22+
- **MongoDB**: v6+ (local or Atlas)
- **Redis**: v7+ (optional for caching)
- **Git**: Latest version

### Environment Setup

#### Frontend Environment

Create `front-end/.env.local`:

```env
# Moralis API Configuration
NEXT_PUBLIC_MORALIS_API_KEY=your_moralis_api_key_here

# API Endpoint
NEXT_PUBLIC_API_URL=http://localhost:8180

# Environment
NODE_ENV=development
```

**Get your Moralis API Key**:
1. Visit [https://moralis.io/](https://moralis.io/)
2. Sign up/Login
3. Navigate to Web3 APIs section
4. Generate a new API key
5. Copy the key to your `.env.local` file

#### Backend Environment

Create `.env` in the root directory:

```env
PORT=8180
NODE_ENV=development
SESSION_SECRET=your_session_secret_here

# MongoDB
DB_CONNECTION=mongodb://localhost:27017/theuniverseeye
DB_NAME=theuniverseeye

# Redis (optional)
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password
REDIS_URL=redis://localhost:6379

# File Storage (AWS S3 or DigitalOcean Spaces)
UPLOAD_PROVIDER=aws
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=your_region
AWS_BUCKET_NAME=your_bucket_name

# Email Service (SendGrid)
SENDGRID_API_KEY=your_sendgrid_key
EMAILTO=your_email@example.com

# JWT Secret
JWT_SECRET=your_jwt_secret

# CORS Origins (add your domains)
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
```

### Installation Steps

#### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd theuniverseye
```

#### 2. Install Frontend Dependencies

```bash
cd front-end
npm install
# or
yarn install
```

#### 3. Install Backend Dependencies

```bash
cd ../back-end
npm install
# or
yarn install
```

#### 4. Database Setup

**MongoDB**:

```bash
# Start MongoDB (if local)
mongod

# Or use MongoDB Atlas cloud database
# Update DB_CONNECTION in .env
```

**Redis** (optional):

```bash
# Start Redis (if local)
redis-server

# Or use Redis cloud service
# Update REDIS_URL in .env
```

#### 5. Seed Initial Data (Backend)

```bash
cd back-end
npm run seed:all
```

This populates the database with:
- Default roles and permissions
- Sample NFT collections
- Metaverse data
- Blog categories
- Static page content

#### 6. Run the Application

**Development Mode**:

```bash
# Terminal 1 - Backend
cd back-end
npm run dev

# Terminal 2 - Frontend
cd front-end
npm run dev
```

**Production Mode**:

```bash
# Build frontend
cd front-end
npm run build
npm start

# Start backend
cd back-end
npm start
```

#### 7. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8180
- **API Documentation**: http://localhost:8180/api/docs (if available)

---

## 🎨 Key Features & Implementation

### 1. NFT Exploration System

#### Live Data Integration

The platform uses **Moralis API** to fetch real-time NFT data:

```javascript
// Services: moralisApi.js
class MoralisApiService {
  async fetchWeeklyTopSales(limit = 3) {
    // Fetches NFT transfers for the past week
    // Filters for sales and enriches with metadata
    // Returns top sales by value
  }
  
  async getTokenMetadata(contractAddress, tokenId) {
    // Fetches detailed NFT metadata
    // Returns name, image, collection info
  }
}
```

#### Dynamic Background Colors

The trending collections section extracts dominant colors from NFT images and applies them as dynamic backgrounds:

```javascript
// Components: TrendingCollectionsHero.jsx
const extractDominantColor = (imageUrl) => {
  // Uses Canvas API to extract dominant color
  // Applies blur and dark overlay for readability
  // Updates parent background dynamically
};
```

#### Card Carousels

- **Featured Collections**: Rotating collection showcases
- **Featured Items**: NFT spotlight carousel
- **Weekly Top Sales**: Auto-rotating top sales (3 seconds)
- **All NFT Section**: Grid with load-more pagination

### 2. Internationalization (i18n)

Built-in support for multiple languages:

```javascript
// Structure: dictionaries/locale.json
{
  "header": {
    "logo": { "logoPath": "...", "logoAlt": "..." },
    "home": "Home",
    "aboutUs": "About Us",
    // ...
  },
  "exploreNft": {
    "title": "Explore NFTs",
    // ...
  }
}

// Usage in components
const { lang } = await params;
const dict = await getDictionaryExploreNftPage(lang);
```

### 3. Responsive Design

All components are mobile-first with Tailwind CSS:

- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- Grid layouts adapt to screen size
- Images optimized with `next/image`
- Touch-friendly interactions

### 4. Performance Optimizations

- **Server-Side Rendering**: Next.js App Router
- **Image Optimization**: Automatic WebP conversion
- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Images and heavy components
- **Caching**: Redis for frequently accessed data
- **CDN**: Static asset delivery via S3

### 5. Authentication & Authorization

**Backend**: Passport.js + JWT + CASL

```javascript
// Middleware: caslAuth.js
const caslAuth = (requiredAction, resource) => {
  return (req, res, next) => {
    // Checks user permissions via CASL
    // Returns 403 if unauthorized
  };
};
```

**Frontend**: Protected routes and role-based UI

### 6. Error Handling

Graceful degradation for API failures:

```javascript
// Fallback data always available
const finalNftList = actualNftList.length > 0 
  ? actualNftList 
  : mockNftList;
```

---

## 🔧 Development Guide

### Code Style

- **ESLint**: Configured with Next.js defaults
- **Prettier**: Recommended for consistent formatting
- **Naming Conventions**:
  - Components: PascalCase (`NFTCard.jsx`)
  - Services: camelCase (`moralisApi.js`)
  - Files: lowercase-dashes where appropriate

### Adding New Features

#### New NFT Component

1. Create component in `app/[lang]/explore-nft/components/`
2. Add data fetching in `page.jsx` (server-side)
3. Pass data to client wrapper
4. Implement in `ExploreNftClient.jsx`

#### New API Endpoint

1. Create controller in `back-end/controllers/`
2. Add route in `back-end/routes/`
3. Add validation in `back-end/validators/`
4. Test with Postman/Thunder Client

### Testing

```bash
# Frontend
cd front-end
npm run lint
npm run build

# Backend
cd back-end
npm test
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

---

## 📊 API Reference

### NFT Endpoints

```
GET /api/nft/search
  Query: search, category, chain, limit, offset
  
GET /api/nft/overview
  Returns: trending stats, collections, items
  
GET /api/nft/sections/:type
  Returns: sections based on type (all, featured, trending)
```

### Metaverse Endpoints

```
GET /api/metaverse/list
  Returns: all metaverse platforms
  
GET /api/metaverse/:slug
  Returns: detailed metaverse info
```

### Blog Endpoints

```
GET /api/blog/posts
  Returns: published blog posts
  
GET /api/blog/:slug
  Returns: blog post details
```

---

## 🚢 Deployment

### Frontend (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd front-end
vercel

# Configure environment variables in Vercel dashboard
```

### Backend (EC2 + Nginx)

```bash
# SSH into EC2 instance
ssh user@your-ec2-ip

# Clone repository
git clone <repo-url>
cd theuniverseye

# Install dependencies
cd back-end && npm install --production

# Configure PM2
pm2 start app.js --name universeeye-api

# Setup Nginx reverse proxy
# Configure SSL with Let's Encrypt

# Setup MongoDB Atlas connection string
# Configure Redis cloud instance
```

### Environment Variables (Production)

Update all sensitive keys for production:
- API keys
- Database credentials
- JWT secrets
- AWS credentials
- CORS origins

---

## 🤝 Contributing

### Project Guidelines

1. Follow the existing code structure
2. Write clear commit messages
3. Add documentation for new features
4. Test thoroughly before PR
5. Maintain i18n translations

### Pull Request Process

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Add/update tests
5. Update documentation
6. Submit PR with description

---

## 📝 License

This project is proprietary software. All rights reserved.

---

## 👤 Author

**Goodwin Jesu Paul**

- LinkedIn: [Your LinkedIn Profile]
- Portfolio: [Your Portfolio]
- Email: [Your Email]

---

## 🙏 Acknowledgments

- **Moralis**: For NFT data APIs
- **OpenSea**: For marketplace integration
- **Next.js Team**: For the amazing framework
- **Tailwind CSS**: For utility-first CSS
- **React Team**: For the UI library

---

## 📈 Roadmap

### Upcoming Features

- [ ] User wallet integration (MetaMask, WalletConnect)
- [ ] NFT buying/selling functionality
- [ ] User profiles and portfolios
- [ ] Favorites and watchlists
- [ ] Real-time price alerts
- [ ] Social features (sharing, comments)
- [ ] Admin dashboard improvements
- [ ] Mobile native app (React Native)
- [ ] Advanced analytics and charts
- [ ] Multi-chain support expansion

### Technical Improvements

- [ ] Add comprehensive test coverage
- [ ] Implement GraphQL API
- [ ] Optimize database queries
- [ ] Add Redis caching strategy
- [ ] Implement WebSocket for real-time updates
- [ ] Performance monitoring (Sentry, DataDog)
- [ ] CI/CD pipeline setup
- [ ] Docker containerization

---

## 🐛 Known Issues

- Image loading can be slow on initial page load
- Search filter state not persisted on page refresh
- Some NFT metadata may be incomplete

---

## 📞 Support

For questions, issues, or feature requests:
- Open an issue on GitHub
- Email: [support email]
- Document your issue thoroughly

---

**Last Updated**: January 2025
**Version**: 1.0.0

