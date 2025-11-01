const express = require("express");
const path = require("path");
const fs = require("fs").promises;
const sharp = require("sharp");
const authenticateJWT = require("../middleware/authenticateJWT");
const {
  validateContactForm,
} = require("../validator/contact/validateContactForm.js");
const {
  validateContactFormApi,
} = require("../validator/contact/validateContactFormApi.js");
const {
  validateChangePassword,
} = require("../validator/auth/validateChangePassword.js");
const {
  validateAuthorFormAdd,
  validateAuthorFormEdit,
} = require("../validator/author/validateAuthorForm.js");
const {
  validatePermissionFormAdd,
  validatePermissionFormEdit,
} = require("../validator/permission/validatePermissionForm.js");
const {
  validateRoleFormAdd,
  validateRoleFormEdit,
} = require("../validator/role/validateRoleForm.js");
const {
  validateUserFormAdd,
  validateUserFormEdit,
} = require("../validator/user/validateUserForm.js");
// Import controllers and config
const apiController = require("../controllers/apiController");
const AuthorController = require("../controllers/authorController.js");
const PermissionController = require("../controllers/permissionController.js");
const RoleController = require("../controllers/roleController.js");
const UserController = require("../controllers/userController.js");
const AuthController = require("../controllers/authController.js");
const PageController = require("../controllers/pageController");
const adminController = require("../controllers/adminController");
const BlogCategoryController = require("../controllers/BlogCategoryController");
const BlogTagController = require("../controllers/BlogTagController");
const BlogPostController = require("../controllers/BlogPostController");
const NftController = require("../controllers/NftController");
const {
  validateHomeFormUpdate,
  validateHomeFormUpdateFlexible,
} = require("../validator/home/validateHomeForm.js");
const {
  validateAboutUsFormUpdate,
  validateAboutUsFormUpdateFlexible,
} = require("../validator/aboutus/validateAboutUsForm.js");
const {
  validateHowItWorkFormUpdate,
} = require("../validator/howitwork/validateHowItWorkForm.js");
const { validateFaqForm } = require("../validator/faqs/validateFaqsForm.js");
const {
  validateFooterForm,
} = require("../validator/footer/validateFooterForm.js");
const {
  validateSocialForm,
} = require("../validator/social/validateSocialForm.js");
const {
  validateHelpSupportForm,
} = require("../validator/helpAndSupport/validateHelpSupportForm.js");
const {
  validatePrivacyPolicyForm,
} = require("../validator/privacyPolicy/validatePrivacyPolicyForm.js");
const {
  validateTermsOfUseForm,
} = require("../validator/termsOfUse/validateTermsOfUseForm.js");
const {
  validateBlogPageForm,
} = require("../validator/blogPage/validateBlogPageForm.js");
const {
  validateBlogCategoryForm,
} = require("../validator/blogCategory/validateBlogCategoryForm.js");
const {
  validateBlogTagForm,
} = require("../validator/blogTag/validateBlogTagForm.js");
const {
  validateBlogPostForm,
} = require("../validator/blogPost/validateBlogPostForm.js");
const {
  validateMetaverseCategoryForm,
} = require("../validator/metaverseCategory/validateMetaverseCategoryForm.js");
const {
  validateMetaverseTypeForm,
} = require("../validator/metaverseType/validateMetaverseTypeForm.js");
const {
  validateMetaverseChainForm,
} = require("../validator/metaverseChain/validateMetaverseChainForm.js");
const {
  validateMetaverseForm,
} = require("../validator/metaverse/validateMetaverseForm.js");
const {
  validateMetaversePageForm,
} = require("../validator/metaversePage/validateMetaversePageForm.js");
const {
  validateNftPageForm,
} = require("../validator/nftPage/validateNftPageForm.js");
const MetaverseCategoryController = require("../controllers/MetaverseCategoryController.js");
const MetaverseTypeController = require("../controllers/MetaverseTypeController.js");
const MetaverseChainController = require("../controllers/MetaverseChainController.js");
const MetaverseController = require("../controllers/MetaverseController.js");
const upload = require("../config/multer");
// Initialize router
const api_route = express.Router();
const authorize = require("../middleware/authorize");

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
/**** API Routes ****/

// Author Routes
api_route.post(
  "/add-author",
  authenticateJWT,
  authorize("create", "Authors"),
  upload.single("image"),
  validateAuthorFormAdd,
  AuthorController.addAuthor
);
// Route for AJAX data fetching
api_route.get(
  "/authors",
  authenticateJWT,
  authorize("read", "Authors"),
  AuthorController.fetchAuthorList
);
// PUT Edit /api/authors
api_route.put(
  "/author/:id",
  authenticateJWT,
  authorize("update", "Authors"),
  upload.single("image"),
  validateAuthorFormEdit,
  AuthorController.updateAuthor
);
// DELETE /api/authors
api_route.delete(
  "/authors",
  authenticateJWT,
  authorize("delete", "Authors"),
  AuthorController.deleteAuthor
);
// Toggle /api/authors
api_route.post(
  "/author-is-active/:id/toggle",
  authenticateJWT,
  authorize("update", "Authors"),
  AuthorController.toggleAuthorStatus
);

// Permission Routes
api_route.post(
  "/add-permission",
  authenticateJWT,
  upload.none(),
  authorize("create", "Permissions"),
  validatePermissionFormAdd,
  PermissionController.addPermission
);
// Route for AJAX data fetching
api_route.get(
  "/permissions",
  authenticateJWT,
  authorize("read", "Permissions"),
  PermissionController.fetchPermissionList
);

// PUT Edit /api/permission
api_route.put(
  "/permission/:id",
  authenticateJWT,
  upload.none(),
  authorize("update", "Permissions"),
  validatePermissionFormEdit,
  PermissionController.updatePermission
);
// DELETE /api/permissions
api_route.delete(
  "/permissions",
  authenticateJWT,
  authorize("delete", "Permissions"),
  PermissionController.deletePermission
);

// Role Routes
api_route.post(
  "/add-role",
  authenticateJWT,
  upload.none(),
  authorize("create", "Roles"),
  validateRoleFormAdd,
  RoleController.addRole
);
// Route for AJAX data fetching
api_route.get(
  "/roles",
  authenticateJWT,
  authorize("read", "Roles"),
  RoleController.fetchRoleList
);
// PUT Edit /api/role
api_route.put(
  "/role/:id",
  authenticateJWT,
  upload.none(),
  authorize("update", "Roles"),
  validateRoleFormEdit,
  RoleController.updateRole
);
// DELETE /api/roles
api_route.delete(
  "/roles",
  authenticateJWT,
  authorize("delete", "Roles"),
  RoleController.deleteRole
);
// User Routes
api_route.post(
  "/add-user",
  authenticateJWT,
  upload.single("image"),
  authorize("create", "Users"),
  validateUserFormAdd,
  UserController.addUser
);
// Route for AJAX data fetching
api_route.get(
  "/users",
  authenticateJWT,
  authorize("read", "Users"),
  UserController.fetchUserList
);
// PUT Edit /api/user
api_route.put(
  "/user/:id",
  authenticateJWT,
  upload.single("image"),
  authorize("update", "Users"),
  validateUserFormEdit,
  UserController.updateUser
);
// Toggle /api/user
api_route.post(
  "/user-is-verified/:id/toggle",
  authenticateJWT,
  authorize("update", "Users"),
  UserController.toggleUserVerified
);
// Toggle /api/user
api_route.post(
  "/user-is-active/:id/toggle",
  authenticateJWT,
  authorize("update", "Users"),
  UserController.toggleUserActive
);
// DELETE /api/users
api_route.delete(
  "/users",
  authenticateJWT,
  authorize("delete", "Users"),
  UserController.deleteUser
);
// Assign role to user
api_route.post(
  "/user/:id/assign-role",
  authenticateJWT,
  authorize("update", "Users"),
  UserController.assignRoleToUser
);
// Get current role of user
api_route.get(
  "/user/:id/current-role",
  authenticateJWT,
  authorize("read", "Users"),
  UserController.getCurrentRole
);
// Change Password
api_route.post(
  "/change-password",
  upload.none(),
  authenticateJWT,
  validateChangePassword,
  AuthController.resetAdminPassword
);
//add-home
api_route.post(
  "/add-home",
  authenticateJWT,
  upload.fields([
    { name: "sectionPosterBackgroundImage", maxCount: 1 },
    { name: "sectionAIDataCenterAssetsImage", maxCount: 1 },
    { name: "sectionFooterImage", maxCount: 1 },
  ]),
  authorize("update", "Home"),
  validateHomeFormUpdate,
  PageController.addHomePages
);
//add-about
api_route.post(
  "/add-about",
  authenticateJWT,
  upload.fields([
    { name: "sectionPosterBackgroundImage", maxCount: 1 },
    { name: "sectionWhoWeAreImage", maxCount: 1 },
    { name: "sectionOurVisionImage", maxCount: 1 },
    { name: "sectionFooterImage", maxCount: 1 },
  ]),
  authorize("update", "AboutUs"),
  validateAboutUsFormUpdate,
  PageController.addAboutUsPages
);
//add-how-it-works
api_route.post(
  "/add-how-it-works",
  authenticateJWT,
  upload.fields([
    { name: "sectionPosterBackgroundImage", maxCount: 1 },
    { name: "sectionTechnologyFlowImage", maxCount: 1 },
    { name: "sectionWhyItWorksImage", maxCount: 1 },
    { name: "sectionFooterImage", maxCount: 1 },
  ]),
  authorize("update", "HowItWorks"),
  validateHowItWorkFormUpdate,
  PageController.addHowItWorksPages
);
// Contact Page Routes
api_route.post(
  "/add-contact",
  authenticateJWT,
  upload.fields([
    { name: "sectionPosterBackgroundImage", maxCount: 1 },
    { name: "sectionFormImage", maxCount: 1 },
    { name: "addressiconImage", maxCount: 1 },
    { name: "phoneiconImage", maxCount: 1 },
    { name: "emailiconImage", maxCount: 1 },
  ]),
  authorize("update", "Contact"),
  validateContactForm,
  PageController.addContactPages
);
// Faqs Page Routes
api_route.post(
  "/add-faqs",
  authenticateJWT,
  upload.none(),
  authorize("update", "Faqs"),
  validateFaqForm,
  PageController.addFaqsPages
);
//add-footer
// Footer Page Routes
api_route.post(
  "/add-footer",
  authenticateJWT,
  upload.fields([{ name: "logoSectionimage", maxCount: 1 }]),
  authorize("update", "Footer"),
  validateFooterForm,
  PageController.addFooterPages
);
//add-social
api_route.post(
  "/add-social",
  authenticateJWT,
  upload.none(),
  authorize("update", "Social"),
  validateSocialForm,
  adminController.updateSocial
);
//update-general-logo
api_route.post(
  "/update-general-logo",
  authenticateJWT,
  upload.fields([
    { name: "logos[0]", maxCount: 1 },
    { name: "logos[1]", maxCount: 1 },
    { name: "logos[2]", maxCount: 1 },
    { name: "logos[3]", maxCount: 1 },
    { name: "logos[4]", maxCount: 1 },
  ]),
  authorize("update", "GeneralLogo"),
  adminController.updateGeneralLogo
);
//add-help-support
api_route.post(
  "/add-help-support",
  authenticateJWT,
  upload.none(),
  authorize("update", "HelpSupport"),
  validateHelpSupportForm,
  PageController.addHelpSupportPages
);
//add-privacy-policy
api_route.post(
  "/add-privacy-policy",
  authenticateJWT,
  upload.none(),
  authorize("update", "PrivacyPolicy"),
  validatePrivacyPolicyForm,
  PageController.addPrivacyPolicyPages
);
//add-terms-of-use
api_route.post(
  "/add-terms-of-use",
  authenticateJWT,
  upload.none(),
  authorize("update", "TermsOfUse"),
  validateTermsOfUseForm,
  PageController.addTermsOfUsePages
);
// add-blog-page
api_route.post(
  "/add-blog-page",
  authenticateJWT,
  upload.none(),
  authorize("update", "Blog"),
  validateBlogPageForm,
  PageController.addBlogPage
);
// Blog Category Routes
api_route.post(
  "/add-blog-category",
  authenticateJWT,
  upload.none(),
  authorize("create", "BlogCategory"),
  validateBlogCategoryForm,
  BlogCategoryController.addBlogCategory
);
// Route for AJAX data fetching
api_route.get(
  "/blog-categories",
  authenticateJWT,
  authorize("read", "BlogCategory"),
  BlogCategoryController.fetchBlogCategoryList
);
// PUT Edit /api/blog-category
api_route.put(
  "/edit-blog-category/:id",
  authenticateJWT,
  authorize("update", "BlogCategory"),
  upload.none(),
  validateBlogCategoryForm,
  BlogCategoryController.updateBlogCategory
);
// DELETE /api/blog-category
api_route.delete(
  "/blog-categories",
  authenticateJWT,
  authorize("delete", "BlogCategory"),
  BlogCategoryController.deleteBlogCategory
);

//Blog Tag Routes
api_route.post(
  "/add-blog-tag",
  authenticateJWT,
  upload.none(),
  authorize("create", "BlogTag"),
  validateBlogTagForm,
  BlogTagController.addBlogTag
);
// Route for AJAX data fetching
api_route.get(
  "/blog-tags",
  authenticateJWT,
  authorize("read", "BlogTag"),
  BlogTagController.fetchBlogTagList
);
// PUT Edit /api/edit-blog-tag
api_route.put(
  "/edit-blog-tag/:id",
  authenticateJWT,
  authorize("update", "BlogTag"),
  upload.none(),
  validateBlogTagForm,
  BlogTagController.updateBlogTag
);
// DELETE /api/blog-tags
api_route.delete(
  "/blog-tags",
  authenticateJWT,
  authorize("delete", "BlogTag"),
  BlogTagController.deleteBlogTag
);
// Blog Post Routes
api_route.post(
  "/add-blog-post",
  authenticateJWT,
  upload.fields([{ name: "blogPostthumbnailImage", maxCount: 1 }]),
  validateBlogPostForm,
  authorize("create", "BlogPost"),
  BlogPostController.addBlogPost
);
// Route for AJAX data fetching
api_route.get(
  "/blog-posts",
  authenticateJWT,
  authorize("read", "BlogPost"),
  BlogPostController.fetchBlogPostList
);
// PUT Edit /api/blog-post
api_route.put(
  "/edit-blog-post/:id",
  authenticateJWT,
  authorize("update", "BlogPost"),
  upload.fields([{ name: "blogPostthumbnailImage", maxCount: 1 }]),
  validateBlogPostForm,
  BlogPostController.updateBlogPost
);
// DELETE /api/blog-posts
api_route.delete(
  "/blog-posts",
  authenticateJWT,
  authorize("delete", "BlogPost"),
  BlogPostController.deleteBlogPost
);

// Metaverse Category Routes
api_route.post(
  "/add-metaverse-category",
  authenticateJWT,
  upload.none(),
  authorize("create", "MetaverseCategory"),
  validateMetaverseCategoryForm,
  MetaverseCategoryController.addMetaverseCategory
);
// Route for AJAX data fetching
api_route.get(
  "/metaverse-categories",
  authenticateJWT,
  authorize("read", "MetaverseCategory"),
  MetaverseCategoryController.fetchMetaverseCategoryList
);
// PUT Edit /api/blog-category
api_route.put(
  "/edit-metaverse-category/:id",
  authenticateJWT,
  authorize("update", "MetaverseCategory"),
  upload.none(),
  validateMetaverseCategoryForm,
  MetaverseCategoryController.updateMetaverseCategory
);
// DELETE /api/blog-category
api_route.delete(
  "/metaverse-categories",
  authenticateJWT,
  authorize("delete", "MetaverseCategory"),
  MetaverseCategoryController.deleteMetaverseCategory
);

// Metaverse Type Routes
api_route.post(
  "/add-metaverse-type",
  authenticateJWT,
  upload.none(),
  authorize("create", "MetaverseType"),
  validateMetaverseTypeForm,
  MetaverseTypeController.addMetaverseType
);
// Route for AJAX data fetching
api_route.get(
  "/metaverse-types",
  authenticateJWT,
  authorize("read", "MetaverseType"),
  MetaverseTypeController.fetchMetaverseTypeList
);
// PUT Edit /api/metaverse-type
api_route.put(
  "/edit-metaverse-type/:id",
  authenticateJWT,
  authorize("update", "MetaverseType"),
  upload.none(),
  validateMetaverseTypeForm,
  MetaverseTypeController.updateMetaverseType
);
// DELETE /api/metaverse-type
api_route.delete(
  "/metaverse-types",
  authenticateJWT,
  authorize("delete", "MetaverseType"),
  MetaverseTypeController.deleteMetaverseType
);

// Metaverse Chain Routes
api_route.post(
  "/add-metaverse-chain",
  authenticateJWT,
  upload.none(),
  authorize("create", "MetaverseChain"),
  validateMetaverseChainForm,
  MetaverseChainController.addMetaverseChain
);
// Route for AJAX data fetching
api_route.get(
  "/metaverse-chains",
  authenticateJWT,
  authorize("read", "MetaverseChain"),
  MetaverseChainController.fetchMetaverseChainList
);
// PUT Edit /api/metaverse-chain
api_route.put(
  "/edit-metaverse-chain/:id",
  authenticateJWT,
  authorize("update", "MetaverseChain"),
  upload.none(),
  validateMetaverseChainForm,
  MetaverseChainController.updateMetaverseChain
);
// DELETE /api/metaverse-chain
api_route.delete(
  "/metaverse-chains",
  authenticateJWT,
  authorize("delete", "MetaverseChain"),
  MetaverseChainController.deleteMetaverseChain
);

// Metaverse Routes
// add-metaverse-page
api_route.post(
  "/add-metaverse-page",
  authenticateJWT,
  upload.none(),
  authorize("update", "Metaverse"),
  validateMetaversePageForm,
  PageController.addMetaversePage
);
// add-metaverse
api_route.post(
  "/add-metaverse",
  authenticateJWT,
  upload.fields([
    { name: "sectionMetaversethumbnailImage", maxCount: 1 },
    { name: "sectionPosterImage", maxCount: 1 },
    { name: "sectionYourJourneyStartsHereImage", maxCount: 1 },
    {
      name: "sectionFromLoginToOwnershipImage",
      maxCount: 1,
    },
    {
      name: "sectionMetaverseIntegrationInvestorBehindThisImage1",
      maxCount: 1,
    },
    {
      name: "sectionMetaverseIntegrationInvestorBehindThisImage2",
      maxCount: 1,
    },
    {
      name: "sectionMetaverseIntegrationImage",
      maxCount: 1,
    },
    {
      name: "sectionVideoPreviewthumbnail",
      maxCount: 1,
    },
  ]),
  authorize("create", "Metaverse"),
  validateMetaverseForm,
  MetaverseController.addMetaverse
);
// Route for AJAX data fetching
api_route.get(
  "/metaverse",
  authenticateJWT,
  authorize("read", "Metaverse"),
  MetaverseController.fetchMetaverseList
);
// PUT Edit /api/metaverse
api_route.put(
  "/edit-metaverse/:id",
  authenticateJWT,
  authorize("update", "Metaverse"),
  upload.fields([
    { name: "sectionMetaversethumbnailImage", maxCount: 1 },
    { name: "sectionPosterImage", maxCount: 1 },
    { name: "sectionYourJourneyStartsHereImage", maxCount: 1 },
    {
      name: "sectionMetaverseIntegrationDesignedForVisionaryInvestorsImage",
      maxCount: 1,
    },
    {
      name: "sectionFromLoginToOwnershipImage",
      maxCount: 1,
    },
    {
      name: "sectionMetaverseIntegrationInvestorBehindThisImage1",
      maxCount: 1,
    },
    {
      name: "sectionMetaverseIntegrationInvestorBehindThisImage2",
      maxCount: 1,
    },
    {
      name: "sectionMetaverseIntegrationImage",
      maxCount: 1,
    },
    {
      name: "sectionVideoPreviewthumbnail",
      maxCount: 1,
    },
  ]),
  validateMetaverseForm,
  MetaverseController.updateMetaverse
);
// DELETE /api/metaverse
api_route.delete(
  "/metaverse",
  authenticateJWT,
  authorize("delete", "Metaverse"),
  MetaverseController.deleteMetaverse
);
// Toggle /api/metaverse
api_route.post(
  "/metaverse-is-featured/:id/toggle",
  authenticateJWT,
  authorize("update", "Metaverse"),
  MetaverseController.toggleMetaverseFeatured
);
// NFT Routes
// add-nft-page
api_route.post(
  "/add-nft-page",
  authenticateJWT,
  upload.none(),
  authorize("update", "Nft"),
  validateNftPageForm,
  PageController.addNftPage
);
// add-nft
api_route.post(
  "/fetch-collection",
  authenticateJWT,
  upload.none(),
  authorize("read", "Nft"),
  NftController.FetchCollection
);
api_route.post(
  "/fetch-nft",
  authenticateJWT,
  upload.none(),
  authorize("read", "Nft"),
  NftController.FetchNft
);
// list nft
api_route.get(
  "/list-nft",
  authenticateJWT,
  authorize("read", "Nft"),
  NftController.ListNft
);
// delete nft
api_route.delete(
  "/nft",
  authenticateJWT,
  authorize("delete", "Nft"),
  NftController.DeleteNft
);

//Front-end Routes
// Home Page Routes
api_route.get("/general/:lang", apiController.GenralData);
api_route.get("/about/:lang", apiController.AboutData);
api_route.get("/howitworks/:lang", apiController.HowItWorksData);
api_route.get("/home/:lang", apiController.HomeData);
api_route.get("/contact/:lang", apiController.ContactData);
api_route.get("/faqs/:lang", apiController.FaqsData);
api_route.get("/help-support/:lang", apiController.HelpSupportData);
api_route.get("/privacy-policy/:lang", apiController.PrivacyPolicyData);
api_route.get("/terms-of-use/:lang", apiController.TermsOfUseData);
api_route.get("/blog-page/:lang", apiController.BlogPageData);
api_route.get("/blogs/:lang", apiController.BlogsData);
api_route.get("/blog/:lang/:slug", apiController.BlogsDetailData);
api_route.get("/metaverse-page/:lang", apiController.MetaversePageData);
api_route.get("/metaverses/:lang", apiController.MetaverseData);
api_route.get("/metaverse/:lang/:slug", apiController.MetaverseDetailData);
api_route.get("/nft-page/:lang", apiController.NftPageData);
api_route.get("/nfts/:lang", apiController.NftListData);
api_route.get("/nft/:lang/:contract/:identifier", apiController.NftDetailData);
// Live NFT overview proxy (OpenSea)
api_route.get("/nft-live/overview/:lang", apiController.NftOverviewLive);
// Live NFT detail proxy (OpenSea)
api_route.get("/nft-live/detail/:lang/:chain/:contract/:identifier", apiController.NftDetailLive);
// Live first NFT of a collection (for deep-link)
api_route.get("/nft-live/collection-first/:lang/:chain/:slug", apiController.NftCollectionFirstNftLive);
// Live NFT search (grid)
api_route.get("/nft-live/search/:lang", apiController.NftSearchLive);
// OpenSea payment tokens per chain
api_route.get("/nft-live/tokens/:lang", apiController.NftPaymentTokensLive);
// Reservoir tokens proxy (browse all NFTs)
api_route.get("/reservoir/tokens/:lang", apiController.ReservoirTokens);
// OpenSea sections
api_route.get("/nft-live/sections/:lang", apiController.OpenSeaSections);
//api_route.get("/contact/:lang", apiController.ContactData);
api_route.post(
  "/contactus/",
  validateContactFormApi,
  apiController.ContactusEmail
);
api_route.post("/upload-image", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  const imageUrl = `${req.file.location}`;
  res.json({ url: imageUrl });
});
module.exports = api_route;
