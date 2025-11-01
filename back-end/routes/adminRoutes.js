// Import required modules
require("dotenv").config();
const express = require("express");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs").promises;
const bodyParser = require("body-parser");
const session = require("express-session");
const auth = require("../middleware/auth.js");
const upload = require("../config/multer");
// Initialize express router
const admin_route = express();

// Configure middleware
admin_route.use(bodyParser.json());
admin_route.use(bodyParser.urlencoded({ extended: true }));
admin_route.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    rolling: true,
    cookie: { maxAge: 24 * 60 * 60 * 1000 },
  })
);

// Configure view engine
admin_route.set("view engine", "ejs");
admin_route.set("views", [
  path.join("./", "/views/admin/"),
  path.join("./", "/views/layout/"),
]);
admin_route.use(express.static("public"));

// File upload utilities
const sanitizeFilename = (filename) => {
  const ext = path.extname(filename);
  const baseName = path.basename(filename, ext);
  const sanitizedBaseName = baseName
    .replace(/[^a-z0-9-_]/gi, "_")
    .toLowerCase();
  return `${sanitizedBaseName}`;
};

// Image compression middleware
const compressImage = async (req, res, next) => {
  if (!req.file) return next();

  try {
    const uploadDir = path.join(__dirname, "../public/assets/userImages");
    await fs.mkdir(uploadDir, { recursive: true });

    const originalName = sanitizeFilename(req.file.originalname);
    const fileName = `${Date.now()}-${originalName}.webp`;
    const filePath = path.join(uploadDir, fileName);

    await sharp(req.file.buffer)
      .resize(800)
      .withMetadata({
        density: 72,
      })
      .toFormat(sharp.format.webp, {
        quality: 50,
      })
      .toFile(filePath);

    req.file.filename = fileName;
    req.file.path = filePath;

    next();
  } catch (error) {
    console.error("Error compressing image:", error);
    next(error);
  }
};

// Import controllers
const adminController = require("../controllers/adminController");
const authController = require("../controllers/authController");
const sliderController = require("../controllers/sliderController.js");
const AuthorController = require("../controllers/authorController.js");
const PermissionController = require("../controllers/permissionController.js");
const RoleController = require("../controllers/roleController.js");
const UserController = require("../controllers/userController.js");
const PageController = require("../controllers/pageController");
const ScriptController = require("../controllers/scriptController");
const SMTPController = require("../controllers/SMTPController");
const authorize = require("../middleware/authorize");
const BlogCategoryController = require("../controllers/BlogCategoryController.js");
const BlogTagController = require("../controllers/BlogTagController.js");
const BlogPostController = require("../controllers/BlogPostController.js");
const MetaverseCategoryController = require("../controllers/MetaverseCategoryController.js");
const MetaverseTypeController = require("../controllers/MetaverseTypeController.js");
const MetaverseChainController = require("../controllers/MetaverseChainController.js");
const MetaverseController = require("../controllers/MetaverseController.js");
// User authentication routes
admin_route.get("/", auth.isLogout, authController.loginLoad);
admin_route.get("/login", auth.isLogout, authController.loginLoad);
admin_route.post("/login", authController.VerifyAdmin);
admin_route.get("/logout", auth.isLogin, authController.logout);

// Admin dashboard routes
admin_route.get("/dashboard", auth.isLogin, authController.loadDashboard);
admin_route.get("/profile", auth.isLogin, authController.adminProfile);
admin_route.post(
  "/profile",
  upload.single("image"),
  authController.editProfile
);

admin_route.get(
  "/change-password",
  auth.isLogin,
  authController.changePassword
);
admin_route.post(
  "/change-password",
  auth.isLogin,
  authController.resetAdminPassword
);

// Slider routes
admin_route.get(
  "/add-slider",
  authorize("create", "Sliders"),
  auth.isLogin,
  sliderController.slideLoad
);
admin_route.get(
  "/view-sliders",
  authorize("read", "Sliders"),
  auth.isLogin,
  sliderController.viewSlide
);
admin_route.post(
  "/add-slider",
  upload.single("image"),
  authorize("create", "Sliders"),
  sliderController.addSlide
);
admin_route.get(
  "/edit-slider",
  authorize("update", "Sliders"),
  auth.isLogin,
  sliderController.editSlider
);
admin_route.post(
  "/edit-slider",
  upload.single("image"),
  authorize("update", "Sliders"),
  sliderController.UpdateSlider
);
admin_route.get(
  "/delete-slider",
  authorize("delete", "Sliders"),
  auth.isLogin,
  sliderController.deleteSlider
);

// Author routes
admin_route.get(
  "/add-author",
  auth.isLogin,
  authorize("create", "Authors"),
  AuthorController.authorLoad
);
admin_route.get(
  "/view-author",
  auth.isLogin,
  authorize("read", "Authors"),
  AuthorController.viewAuthor
);
admin_route.get(
  "/edit-author",
  auth.isLogin,
  authorize("update", "Authors"),
  AuthorController.editAuthor
);

// Permissions routes
admin_route.get(
  "/add-permission",
  authorize("create", "Permissions"),
  auth.isLogin,
  PermissionController.permissionLoad
);
admin_route.get(
  "/view-permission",
  authorize("read", "Permissions"),
  auth.isLogin,
  PermissionController.viewPermission
);
admin_route.get(
  "/edit-permission",
  authorize("update", "Permissions"),
  auth.isLogin,
  PermissionController.editPermission
);

// Role routes
admin_route.get(
  "/add-role",
  authorize("create", "Roles"),
  auth.isLogin,
  RoleController.roleLoad
);
admin_route.get(
  "/view-role",
  authorize("read", "Roles"),
  auth.isLogin,
  RoleController.viewRole
);
admin_route.get(
  "/edit-role",
  authorize("update", "Roles"),
  auth.isLogin,
  RoleController.editRole
);

// User routes
admin_route.get(
  "/add-user",
  auth.isLogin,
  authorize("create", "Users"),
  UserController.userLoad
);
admin_route.get(
  "/view-user",
  authorize("read", "Users"),
  auth.isLogin,
  UserController.viewUser
);
admin_route.get(
  "/edit-user",
  authorize("update", "Users"),
  auth.isLogin,
  UserController.editUser
);

admin_route.get(
  "/add-script",
  authorize("create", "Scripts"),
  auth.isLogin,
  ScriptController.scriptLoad
);
admin_route.post(
  "/add-script",
  authorize("update", "Scripts"),
  auth.isLogin,
  ScriptController.addScripts
);

// SMTP routes
admin_route.get(
  "/smtp-email",
  authorize("read", "SMTP"),
  auth.isLogin,
  SMTPController.smtpLoad
);
admin_route.post(
  "/smtp-email",
  authorize("update", "SMTP"),
  SMTPController.setSMTP
);

admin_route.get(
  "/setting-seo",
  authorize("read", "Seo"),
  auth.isLogin,
  adminController.manageSeo
);
admin_route.post(
  "/setting-seo",
  authorize("update", "Seo"),
  upload.fields([
    { name: "metaogimage", maxCount: 1 },
    { name: "sitelogoimage", maxCount: 1 },
    { name: "sitefaviconimage", maxCount: 1 },
  ]),
  adminController.updateSeo
);

//home page routes
admin_route.get(
  "/home",
  authorize("read", "Home"),
  auth.isLogin,
  PageController.pageHomeLoad
);
admin_route.get(
  "/about-us",
  authorize("update", "AboutUs"),
  auth.isLogin,
  PageController.pageAboutUsLoad
);
admin_route.get(
  "/how-it-works",
  authorize("update", "HowItWorks"),
  auth.isLogin,
  PageController.pageHowItWorksLoad
);

admin_route.get(
  "/contact-us",
  authorize("update", "Contact"),
  auth.isLogin,
  PageController.pageContactLoad
);
admin_route.get(
  "/faqs",
  authorize("update", "Faqs"),
  auth.isLogin,
  PageController.pageFaqsLoad
);
admin_route.get(
  "/footer",
  authorize("read", "Footer"),
  auth.isLogin,
  PageController.pageFooterLoad
);
// Social routes
admin_route.get(
  "/social",
  authorize("read", "Social"),
  auth.isLogin,
  adminController.manageSocial
);
// General Logo routes
admin_route.get(
  "/general-logo",
  authorize("read", "GeneralLogo"),
  auth.isLogin,
  adminController.manageGeneralLogo
);
// Help Support routes
admin_route.get(
  "/help-support",
  authorize("read", "HelpSupport"),
  auth.isLogin,
  PageController.pageHelpSupportLoad
);
// Privacy Policy routes
admin_route.get(
  "/privacy-policy",
  authorize("read", "PrivacyPolicy"),
  auth.isLogin,
  PageController.pagePrivacyPolicyLoad
);
// Metaverse Page routes
admin_route.get(
  "/terms-of-use",
  authorize("read", "TermsOfUse"),
  auth.isLogin,
  PageController.pageTermsOfUseLoad
);
// Blog Page routes
admin_route.get(
  "/blog-page",
  authorize("read", "Blog"),
  auth.isLogin,
  PageController.pageBlogLoad
);
// Blog Category routes
admin_route.get(
  "/add-blog-category",
  auth.isLogin,
  authorize("create", "BlogCategory"),
  BlogCategoryController.blogCategoryLoad
);
admin_route.get(
  "/view-blog-category",
  auth.isLogin,
  authorize("read", "BlogCategory"),
  BlogCategoryController.viewBlogCategory
);
admin_route.get(
  "/edit-blog-category",
  auth.isLogin,
  authorize("update", "BlogCategory"),
  BlogCategoryController.editBlogCategory
);
// Blog Tags routes
admin_route.get(
  "/add-blog-tag",
  auth.isLogin,
  authorize("create", "BlogTag"),
  BlogTagController.blogTagLoad
);
admin_route.get(
  "/view-blog-tag",
  auth.isLogin,
  authorize("read", "BlogTag"),
  BlogTagController.viewBlogTag
);
admin_route.get(
  "/edit-blog-tag",
  auth.isLogin,
  authorize("update", "BlogTag"),
  BlogTagController.editBlogTag
);
// Blog Post routes
admin_route.get(
  "/add-blog-post",
  auth.isLogin,
  authorize("create", "BlogPost"),
  BlogPostController.blogPostLoad
);
admin_route.get(
  "/view-blog-post",
  auth.isLogin,
  authorize("read", "BlogPost"),
  BlogPostController.viewBlogPost
);
admin_route.get(
  "/edit-blog-post",
  auth.isLogin,
  authorize("update", "BlogPost"),
  BlogPostController.editBlogPost
);

// Metaverse Category routes
admin_route.get(
  "/add-metaverse-category",
  auth.isLogin,
  authorize("create", "MetaverseCategory"),
  MetaverseCategoryController.metaverseCategoryLoad
);
admin_route.get(
  "/view-metaverse-category",
  auth.isLogin,
  authorize("read", "MetaverseCategory"),
  MetaverseCategoryController.viewMetaverseCategory
);
admin_route.get(
  "/edit-metaverse-category",
  auth.isLogin,
  authorize("update", "MetaverseCategory"),
  MetaverseCategoryController.editMetaverseCategory
);

// Metaverse Type routes
admin_route.get(
  "/add-metaverse-type",
  auth.isLogin,
  authorize("create", "MetaverseType"),
  MetaverseTypeController.metaverseTypeLoad
);
admin_route.get(
  "/view-metaverse-type",
  auth.isLogin,
  authorize("read", "MetaverseType"),
  MetaverseTypeController.viewMetaverseType
);
admin_route.get(
  "/edit-metaverse-type",
  auth.isLogin,
  authorize("update", "MetaverseType"),
  MetaverseTypeController.editMetaverseType
);
// Metaverse Chain routes
admin_route.get(
  "/add-metaverse-chain",
  auth.isLogin,
  authorize("create", "MetaverseChain"),
  MetaverseChainController.metaverseChainLoad
);
admin_route.get(
  "/view-metaverse-chain",
  auth.isLogin,
  authorize("read", "MetaverseChain"),
  MetaverseChainController.viewMetaverseChain
);
admin_route.get(
  "/edit-metaverse-chain",
  auth.isLogin,
  authorize("update", "MetaverseChain"),
  MetaverseChainController.editMetaverseChain
);
// Metaverse Page routes
admin_route.get(
  "/metaverse-page",
  authorize("read", "Metaverse"),
  auth.isLogin,
  PageController.pageMetaverseLoad
);
// Metaverse routes
admin_route.get(
  "/add-metaverse",
  auth.isLogin,
  authorize("create", "Metaverse"),
  MetaverseController.metaverseLoad
);
admin_route.get(
  "/view-metaverse",
  auth.isLogin,
  authorize("read", "Metaverse"),
  MetaverseController.viewMetaverse
);
admin_route.get(
  "/edit-metaverse",
  auth.isLogin,
  authorize("update", "Metaverse"),
  MetaverseController.editMetaverse
);

// nft Page routes
admin_route.get(
  "/nft-page",
  authorize("update", "Nft"),
  auth.isLogin,
  PageController.pageNftLoad
);
// fetch collection routes
admin_route.get(
  "/fetch-collection",
  authorize("read", "Nft"),
  auth.isLogin,
  PageController.pageFetchCollectionLoad
);
// fetch nft routes
admin_route.get(
  "/fetch-nft",
  authorize("read", "Nft"),
  auth.isLogin,
  PageController.pageFetchNftLoad
);
// list nft
admin_route.get(
  "/list-nft",
  authorize("read", "Nft"),
  auth.isLogin,
  PageController.pageListNftLoad
);
// Catch-all route
admin_route.get("*", function (req, res) {
  res.redirect("/");
});

module.exports = admin_route;
