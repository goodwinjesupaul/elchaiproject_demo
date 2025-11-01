# Technical Architecture Documentation

## Table of Contents
1. [System Architecture](#system-architecture)
2. [Frontend Architecture](#frontend-architecture)
3. [Backend Architecture](#backend-architecture)
4. [Database Design](#database-design)
5. [API Design](#api-design)
6. [Security Architecture](#security-architecture)
7. [Deployment Architecture](#deployment-architecture)
8. [Performance Optimization](#performance-optimization)

---

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│                    (Browser / Mobile)                        │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTPS
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                     CDN / Edge Network                       │
│              (CloudFront / Vercel Edge)                      │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
┌───────────────┐        ┌─────────────────┐
│   Frontend    │        │   Backend API   │
│   (Next.js)   │◄──────►│   (Express.js)  │
│  Port: 3000   │  REST  │   Port: 8180    │
└───────┬───────┘        └────────┬────────┘
        │                         │
        ▼                         ▼
┌───────────────┐        ┌─────────────────┐
│ Static Assets │        │  Authentication │
│      CDN      │        │     (JWT)       │
└───────────────┘        └─────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
            ┌───────────┐  ┌──────────┐  ┌──────────┐
            │ MongoDB   │  │  Redis   │  │ External │
            │ (Atlas)   │  │  Cache   │  │   APIs   │
            └───────────┘  └──────────┘  └──────────┘
```

---

## Frontend Architecture

### Next.js 15 App Router Structure

#### Directory Layout

```
front-end/app/
├── layout.js                 # Root layout (HTML wrapper)
├── globals.css               # Global styles
├── [lang]/                   # Internationalized routing
│   ├── layout.js             # Language-specific layout
│   ├── page.js               # Home page
│   ├── components/           # Shared components
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Footer.jsx        # Site footer
│   │   └── ...
│   │
│   ├── explore-nft/          # NFT feature module
│   │   ├── page.jsx          # Server component (data fetching)
│   │   ├── components/
│   │   │   ├── ExploreNftClient.jsx     # Client wrapper
│   │   │   ├── TrendingCollectionsHero.jsx
│   │   │   ├── WeeklyTopSales.jsx
│   │   │   ├── FeaturedCollections.jsx
│   │   │   ├── FeaturedItems.jsx
│   │   │   ├── AllNftSection.jsx
│   │   │   ├── TopFilters.jsx
│   │   │   ├── SideToggleBar.jsx
│   │   │   └── ...
│   │   │
│   │   ├── hooks/
│   │   │   └── useWeeklyTopSales.js
│   │   │
│   │   └── services/
│   │       └── moralisApi.js
│   │
│   ├── explore-metaverse/    # Metaverse feature module
│   ├── blogs/                # Blog feature module
│   ├── about-us/             # Static pages
│   └── contact-us/
│
├── fonts/                    # Custom fonts
└── favicon.ico               # Favicon
```

#### Key Architectural Patterns

**1. Server Components (Default)**
```javascript
// page.jsx - Server Component
export default async function Page({ params }) {
  const { lang } = await params;
  
  // Data fetching on server
  const [dict, nftList] = await Promise.all([
    getDictionaryExploreNftPage(lang),
    getNftSearchLive(lang)
  ]);
  
  return <ExploreNftClient dict={dict} nftList={nftList} />;
}
```

**2. Client Components (Interactive)**
```javascript
// ExploreNftClient.jsx
"use client";
import { useState } from 'react';

export default function ExploreNftClient({ dict, nftList }) {
  const [state, setState] = useState();
  
  // Client-side interactivity
  return <div>{/* Interactive UI */}</div>;
}
```

**3. Custom Hooks Pattern**
```javascript
// useWeeklyTopSales.js
export function useWeeklyTopSales(limit = 3) {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchData() {
      const data = await moralisApi.fetchWeeklyTopSales(limit);
      setSales(data);
      setLoading(false);
    }
    fetchData();
  }, [limit]);
  
  return { sales, loading };
}
```

**4. Service Layer Pattern**
```javascript
// moralisApi.js
class MoralisApiService {
  async fetchWeeklyTopSales(limit) {
    // API abstraction
    // Error handling
    // Data transformation
  }
}

export default new MoralisApiService();
```

### State Management

- **Server State**: Fetched on server, passed as props
- **Client State**: React `useState` for UI state
- **Global State**: Context API (for language, theme)
- **Async State**: React hooks (useEffect, useQuery)

### Styling Strategy

```javascript
// Tailwind CSS Utility Classes
<div className="bg-black text-white p-4 rounded-xl">
  <h1 className="text-2xl font-bold">NFT Card</h1>
</div>

// Responsive Design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Adapts to screen size */}
</div>

// Dark Mode (Future)
<div className="bg-white dark:bg-black">
  {/* Theme-aware styling */}
</div>
```

### Image Optimization

```javascript
// Next.js Image Component
import Image from 'next/image';

<Image
  src={nft.image}
  alt={nft.name}
  width={320}
  height={320}
  fill           // or specific dimensions
  className="object-cover"
  sizes="(max-width: 768px) 100vw, 33vw"
  loading="lazy"
  unoptimized={false}
/>
```

---

## Backend Architecture

### Express.js MVC Pattern

```
back-end/
├── app.js                    # Application entry point
│   ├── Middleware setup      # CORS, body-parser, session
│   ├── Routes configuration  # API routes
│   └── Error handling        # Global error handler
│
├── config/                   # Configuration modules
│   ├── mongoose.js          # Database connection
│   ├── passport.js          # Auth strategies
│   ├── redis.js             # Cache connection
│   ├── multer.js            # File upload config
│   └── flash.js             # Flash messages
│
├── controllers/              # Business logic (MVC - C)
│   ├── NftController.js
│   ├── MetaverseController.js
│   ├── BlogPostController.js
│   ├── authController.js
│   └── ...
│
├── models/                   # Database schemas (MVC - M)
│   ├── User.js
│   ├── NFT.js
│   ├── Metaverse.js
│   └── ...
│
├── routes/                   # API routes (MVC - V)
│   ├── index.js             # Main router
│   └── nftRoutes.js         # NFT-specific routes
│
├── middleware/               # Custom middleware
│   ├── auth.js              # JWT authentication
│   ├── caslAuth.js          # CASL authorization
│   ├── errorHandler.js      # Error handling
│   └── setAbilityLocals.js  # Permission injection
│
├── validators/               # Input validation
│   ├── nftValidator.js
│   └── userValidator.js
│
├── services/                 # External services
│   └── ability.js           # CASL abilities
│
├── utils/                    # Helper functions
│   └── AppError.js          # Custom error class
│
├── workers/                  # Background jobs
│   └── notificationWorker.js
│
└── queues/                   # BullMQ queues
    └── emailQueue.js
```

### Request Flow

```
Client Request
    │
    ▼
Express Middleware Stack
    ├── CORS
    ├── Rate Limiting
    ├── Body Parser
    ├── Session Management
    └── Trust Proxy
    │
    ▼
Route Handler
    │
    ▼
Authentication Middleware
    ├── Verify JWT Token
    └── Attach User to Request
    │
    ▼
Authorization Middleware (CASL)
    ├── Check User Permissions
    └── Allow/Deny Request
    │
    ▼
Validation Middleware
    ├── Sanitize Input
    └── Validate Schema
    │
    ▼
Controller
    ├── Business Logic
    ├── Database Operations
    ├── External API Calls
    └── Response Formulation
    │
    ▼
Response to Client
```

### Controller Pattern

```javascript
// Example: NftController.js
exports.getNftList = async (req, res, next) => {
  try {
    // 1. Extract query parameters
    const { search, category, chain, limit, offset } = req.query;
    
    // 2. Build filter object
    const filter = {};
    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;
    if (chain) filter.chain = chain;
    
    // 3. Query database
    const nfts = await NFT.find(filter)
      .limit(parseInt(limit) || 20)
      .skip(parseInt(offset) || 0)
      .sort({ createdAt: -1 });
    
    // 4. Get total count
    const total = await NFT.countDocuments(filter);
    
    // 5. Return response
    res.json({
      nftList: nfts,
      pagination: {
        total,
        limit: parseInt(limit) || 20,
        offset: parseInt(offset) || 0
      }
    });
  } catch (error) {
    next(error); // Pass to error handler
  }
};
```

### Middleware Chain

```javascript
// app.js
const express = require('express');
const app = express();

// 1. Pre-processing Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit());

// 2. Session Middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  store: MongoStore.create({
    mongoUrl: process.env.DB_CONNECTION,
    collectionName: 'sessions'
  }),
  resave: false,
  saveUninitialized: false
}));

// 3. Auth Middleware
app.use(passport.initialize());
app.use(passport.session());

// 4. CASL Ability Middleware
app.use(setAbilityLocals);

// 5. Routes
app.use('/api', routes);

// 6. Error Handling Middleware (must be last)
app.use(errorHandler);
```

---

## Database Design

### MongoDB Collections

```javascript
// User Collection
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  name: String,
  role: ObjectId (ref: Role),
  permissions: [ObjectId] (ref: Permission),
  createdAt: Date,
  updatedAt: Date
}

// NFT Collection
{
  _id: ObjectId,
  contract: String,
  tokenId: String,
  name: String,
  description: String,
  image: String,
  metadata: Object,
  floor: Number,
  chain: String,
  category: String,
  collection: {
    name: String,
    slug: String,
    image: String
  },
  traits: [Object],
  createdAt: Date,
  updatedAt: Date
}

// Metaverse Collection
{
  _id: ObjectId,
  name: String,
  slug: String,
  description: String,
  image: String,
  category: ObjectId (ref: MetaverseCategory),
  type: ObjectId (ref: MetaverseType),
  chain: ObjectId (ref: MetaverseChain),
  features: [String],
  links: Object,
  status: String,
  createdAt: Date,
  updatedAt: Date
}

// BlogPost Collection
{
  _id: ObjectId,
  title: String,
  slug: String,
  content: String,
  excerpt: String,
  featuredImage: String,
  author: ObjectId (ref: User),
  category: ObjectId (ref: BlogCategory),
  tags: [ObjectId] (ref: BlogTag),
  status: String,
  publishedAt: Date,
  createdAt: Date,
  updatedAt: Date
}

// Role Collection
{
  _id: ObjectId,
  name: String,
  permissions: [ObjectId] (ref: Permission),
  createdAt: Date,
  updatedAt: Date
}

// Permission Collection
{
  _id: ObjectId,
  action: String,
  resource: String,
  conditions: Object,
  createdAt: Date
}
```

### Indexes

```javascript
// Performance Indexes
NFT.createIndex({ contract: 1, tokenId: 1 }, { unique: true });
NFT.createIndex({ name: 'text', description: 'text' });
NFT.createIndex({ chain: 1, category: 1 });
NFT.createIndex({ createdAt: -1 });

User.createIndex({ email: 1 }, { unique: true });
BlogPost.createIndex({ slug: 1 }, { unique: true });
Metaverse.createIndex({ slug: 1 }, { unique: true });
```

### Relationships

```javascript
// Mongoose Schema Relationships
User.belongsTo(Role);
Role.hasMany(Permission);

NFT.belongsTo(Collection);
BlogPost.belongsTo(User, { as: 'author' });
BlogPost.belongsTo(BlogCategory);
BlogPost.belongsToMany(BlogTag);

Metaverse.belongsTo(MetaverseCategory);
Metaverse.belongsTo(MetaverseType);
Metaverse.belongsTo(MetaverseChain);
```

---

## API Design

### RESTful Endpoints

#### NFT APIs

```
GET    /api/nft/search           # Search NFTs with filters
GET    /api/nft/:contract/:id    # Get specific NFT
GET    /api/nft/overview         # Get overview stats
GET    /api/nft/sections/:type   # Get section-based NFTs
POST   /api/nft                  # Create NFT (admin)
PUT    /api/nft/:id              # Update NFT (admin)
DELETE /api/nft/:id              # Delete NFT (admin)
```

#### Metaverse APIs

```
GET    /api/metaverse/list       # List all metaverses
GET    /api/metaverse/:slug      # Get metaverse details
POST   /api/metaverse            # Create metaverse (admin)
PUT    /api/metaverse/:slug      # Update metaverse (admin)
DELETE /api/metaverse/:slug      # Delete metaverse (admin)
```

#### Blog APIs

```
GET    /api/blog/posts           # List published posts
GET    /api/blog/:slug           # Get post details
POST   /api/blog                 # Create post (author)
PUT    /api/blog/:slug           # Update post (author)
DELETE /api/blog/:slug           # Delete post (author/admin)
```

#### Authentication APIs

```
POST   /api/auth/register        # User registration
POST   /api/auth/login           # User login
POST   /api/auth/logout          # User logout
GET    /api/auth/me              # Get current user
POST   /api/auth/refresh         # Refresh token
POST   /api/auth/forgot-password # Password reset request
POST   /api/auth/reset-password  # Password reset
```

### Response Format

```javascript
// Success Response
{
  success: true,
  data: { /* response data */ },
  message: "Operation successful",
  metadata: { /* pagination, etc. */ }
}

// Error Response
{
  success: false,
  error: {
    code: "ERROR_CODE",
    message: "Human-readable error message",
    details: { /* additional details */ }
  }
}

// Paginated Response
{
  success: true,
  data: [ /* array of items */ ],
  pagination: {
    total: 100,
    limit: 20,
    offset: 0,
    page: 1,
    pages: 5
  }
}
```

---

## Security Architecture

### Authentication Flow

```
User Login
    │
    ▼
POST /api/auth/login
    ├── Validate credentials
    ├── Generate JWT token
    ├── Set httpOnly cookie
    └── Return user data
    │
    ▼
Client stores token
    │
    ▼
Subsequent Requests
    ├── Include token in header
    ├── auth middleware verifies
    ├── Attach user to request
    └── Continue to controller
```

### Authorization (CASL)

```javascript
// Define abilities
const { defineAbility } = require('@casl/ability');

const abilities = {
  admin: defineAbility((can, cannot) => {
    can('manage', 'all'); // Can do everything
  }),
  
  author: defineAbility((can, cannot) => {
    can('read', 'BlogPost');
    can('create', 'BlogPost');
    can('update', 'BlogPost', { author: userId });
    can('delete', 'BlogPost', { author: userId });
  }),
  
  user: defineAbility((can, cannot) => {
    can('read', 'NFT');
    can('read', 'Metaverse');
    cannot('create', 'BlogPost');
  })
};

// Check in middleware
const caslAuth = (action, resource) => {
  return (req, res, next) => {
    if (req.ability.can(action, resource)) {
      next();
    } else {
      res.status(403).json({ error: 'Forbidden' });
    }
  };
};
```

### Security Measures

1. **Password Hashing**: bcryptjs (10 rounds)
2. **JWT Tokens**: Expiring tokens, httpOnly cookies
3. **Rate Limiting**: Express rate-limit middleware
4. **Input Validation**: express-validator
5. **SQL Injection**: MongoDB (no SQL queries)
6. **XSS Protection**: Input sanitization
7. **CSRF Protection**: SameSite cookies
8. **CORS**: Whitelisted origins
9. **HTTPS**: SSL/TLS in production
10. **Environment Variables**: Sensitive data in .env

---

## Deployment Architecture

### Production Setup

```
┌─────────────────────────────────────────────┐
│           CloudFront CDN                     │
│          (Static Assets)                     │
└────────────────────┬────────────────────────┘
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
┌───────────────┐        ┌─────────────────┐
│   Vercel      │        │   EC2 Instance   │
│   Frontend    │        │   Backend API    │
│               │        │                  │
│  • Next.js    │        │  • Node.js       │
│  • SSR        │        │  • PM2           │
│  • Edge       │        │  • Nginx         │
└───────────────┘        └────────┬─────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
            ┌───────────┐  ┌──────────┐  ┌──────────┐
            │ MongoDB   │  │  Redis   │  │   AWS    │
            │  Atlas    │  │  Cloud   │  │    S3    │
            │           │  │          │  │          │
            │  Cluster  │  │  Cache   │  │  Images  │
            └───────────┘  └──────────┘  └──────────┘
```

### Nginx Configuration

```nginx
# /etc/nginx/sites-available/universeeye
server {
    listen 80;
    server_name tue.aknexus.co;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name tue.aknexus.co;

    ssl_certificate /etc/letsencrypt/live/tue.aknexus.co/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tue.aknexus.co/privkey.pem;

    # API Proxy
    location /api/ {
        proxy_pass http://localhost:8180;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Frontend Static Assets
    location / {
        proxy_pass https://universeeye.vercel.app;
        proxy_ssl_server_name on;
    }
}
```

### PM2 Process Management

```bash
# ecosystem.config.js
module.exports = {
  apps: [{
    name: 'universeeye-api',
    script: './back-end/app.js',
    instances: 2,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 8180
    }
  }]
};

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

---

## Performance Optimization

### Frontend Optimizations

1. **Code Splitting**: Route-based + dynamic imports
2. **Image Optimization**: Next.js Image component
3. **Font Optimization**: next/font with subsetting
4. **Minification**: Production builds
5. **CDN**: Static asset delivery
6. **Lazy Loading**: Images and components
7. **Prefetching**: Link prefetch for faster navigation

### Backend Optimizations

1. **Database Indexing**: Strategic indexes on queries
2. **Query Optimization**: Lean queries, projection
3. **Caching**: Redis for frequently accessed data
4. **Connection Pooling**: Mongoose connection pool
5. **Compression**: Gzip/Brotli compression
6. **Rate Limiting**: Prevent abuse
7. **Background Jobs**: BullMQ for async tasks

### Caching Strategy

```javascript
// Redis Caching Example
const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL);

// Cache middleware
const cacheMiddleware = async (req, res, next) => {
  const key = `cache:${req.path}:${JSON.stringify(req.query)}`;
  
  // Try to get from cache
  const cached = await redis.get(key);
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  // If not cached, continue and cache response
  const originalJson = res.json.bind(res);
  res.json = (data) => {
    redis.setex(key, 3600, JSON.stringify(data)); // Cache for 1 hour
    return originalJson(data);
  };
  
  next();
};
```

---

## Monitoring & Logging

### Error Tracking

```javascript
// Error Handler Middleware
const errorHandler = (err, req, res, next) => {
  // Log error
  console.error('Error:', err);
  
  // Send to monitoring service (Sentry, etc.)
  if (process.env.NODE_ENV === 'production') {
    // Sentry.captureException(err);
  }
  
  // Return response
  res.status(err.statusCode || 500).json({
    success: false,
    error: {
      message: err.message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
};
```

### Performance Monitoring

- **Frontend**: Web Vitals, Lighthouse
- **Backend**: Response time logging
- **Database**: Slow query logs
- **API**: Rate limit tracking

---

**This architecture is designed for scalability, maintainability, and performance.**

