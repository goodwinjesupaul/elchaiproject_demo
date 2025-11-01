// Environment and core dependencies
require("dotenv").config({ path: '../.env' });
const express = require("express");
const path = require("path");
const passport = require("passport");
require("./config/passport");
const cookieParser = require("cookie-parser");
const flash = require("connect-flash");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const connectDB = require("./config/mongoose");
const flashmiddleware = require("./config/flash");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const AppError = require("./utils/AppError");
const errorHandler = require("./middleware/errorHandler");
const caslAuth = require("./middleware/caslAuth");
const { sendRadiusRequest } = require("./config/redis");
sendRadiusRequest("testuser", "testpass");
// Initialize express app
const app = express();
const setAbilityLocals = require("./middleware/setAbilityLocals");
// 👇 Connect MongoDB before anything else
connectDB();
// ======================
// Middleware Setup
// ======================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json({ limit: "200mb" })); // default is 100kb
app.use(express.urlencoded({ extended: true, limit: "200mb" }));
// default: allow all origins (development only)
app.use(cors());

// Initialize allowedOrigins outside the if/else block
let allowedOrigins = [];

if (process.env.NODE_ENV === "development") {
  allowedOrigins = [
    "http://localhost:3000",
    "http://127.0.0.1:8180",
    "http://localhost:8180",
    "https://universeeye.vercel.app",
    "https://www.universeeye.vercel.app",
    "https://www.tue.aknexus.co",
    "https://tue.aknexus.co",
    "https://159.223.184.225",
  ];
} else {
  allowedOrigins = [
    "https://universeeye.vercel.app",
    "https://www.universeeye.vercel.app",
    "https://www.tue.aknexus.co",
    "https://tue.aknexus.co",
    "https://159.223.184.225",
  ];
}

// Now this uses the correct array
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// Trust proxy (Nginx ke liye, 1 proxy layer assume kar rahe hain)
app.set("trust proxy", 1); // Better specificity than 'true'

// 100 requests per IP per window
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // 100 requests per IP per window
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many requests from this IP, please try again later.",
});

app.use(limiter);
// ======================
// Session Configuration
// ======================
const sessionStore = MongoStore.create({
  mongoUrl: process.env.DB_CONNECTION,
  collectionName: "sessions",
  ttl: 14 * 24 * 60 * 60, // 14 days
  autoRemove: "native",
  touchAfter: 24 * 3600, // 24 hours
});

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    rolling: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 14 },
  })
);

// ======================
// Authentication Setup
// ======================
app.use(passport.initialize());
app.use(passport.session());
app.use(cookieParser());
app.use(flash());
app.use(flashmiddleware.setflash);

// User session middleware
app.use((req, res, next) => {
  res.locals.user = req.session.user_id;
  next();
});
app.use(caslAuth); // globally
app.use(setAbilityLocals); // globally
// ======================
// Route Configuration
// ======================
const adminRoute = require("./routes/adminRoutes");
const apiRoute = require("./routes/apiRoutes");
app.use("/api", apiRoute);
app.use("/", adminRoute);

// Global error handler
app.use(errorHandler);

// Multer error handler
// app.use((err, req, res, next) => {
//   console.error("❌ Multer/S3 Error:", err);
//   res.status(500).json({ error: err.message });
// });

// Error handling middleware (MUST be after routes and CORS)
app.use((err, req, res, next) => {
  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      data: { success: 0, message: "CORS Error: Origin not allowed", error: 1 },
    });
  }
  // Other errors
  return res.status(500).json({
    data: { success: 0, message: "Internal Server Error", error: 1 },
  });
});

// Handle undefined routes
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});
// ======================
// Server Initialization
// ======================
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
