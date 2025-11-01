const multer = require("multer");
const multerS3 = require("multer-s3");
const { S3Client } = require("@aws-sdk/client-s3");
const path = require("path");

let storage;

(async () => {
  try {
    if (process.env.UPLOAD_PROVIDER === "do") {
      const s3 = new S3Client({
        endpoint: process.env.DO_SPACES_ENDPOINT,
        region: process.env.DO_SPACES_REGION,
        credentials: {
          accessKeyId: process.env.DO_SPACES_KEY,
          secretAccessKey: process.env.DO_SPACES_SECRET,
        },
        maxAttempts: 3,
        httpOptions: { timeout: 30000 },
      });
      storage = multerS3({
        s3,
        bucket: process.env.DO_SPACES_BUCKET,
        acl: "public-read",
        metadata: (req, file, cb) => cb(null, { fieldName: file.fieldname }),
        key: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1e9);
          const filename =
            file.fieldname +
            "-" +
            uniqueSuffix +
            path.extname(file.originalname);

          cb(null, `uploads/${filename}`);
        },
      });
    } else if (process.env.UPLOAD_PROVIDER === "aws") {
      const s3 = new S3Client({
        region: process.env.AWS_REGION,
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      });
      storage = multerS3({
        s3,
        bucket: process.env.AWS_BUCKET_NAME,
        metadata: (req, file, cb) => cb(null, { fieldName: file.fieldname }),
        key: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1e9);
          const filename =
            file.fieldname +
            "-" +
            uniqueSuffix +
            path.extname(file.originalname);
          cb(null, `uploads/${filename}`);
        },
      });
    }
  } catch (err) {
    console.error("Multer setup error:", err);
  }
})().catch(console.error);

const fileFilter = (req, file, cb) => {
  try {
    if (!file || !file.mimetype) return cb(new Error("Invalid file"), false);
    const isImage = file.mimetype.startsWith("image/");
    const isVideo = file.mimetype.startsWith("video/");
    if (isImage || isVideo) return cb(null, true);
    return cb(new Error("Only image and video files are allowed!"), false);
  } catch (e) {
    return cb(e, false);
  }
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: 200 * 1024 * 1024 }, // 100MB
});
