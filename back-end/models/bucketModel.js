const mongoose = require("mongoose");
const configurationSchema = new mongoose.Schema({
  upload_provider: {
    type: String,
    enum: ["aws", "do"],
    default: "aws",
    required: true,
  },
  aws_config: {
    region: {
      type: String,
      default: "eu-north-1",
    },
    access_key_id: {
      type: String,
      default: "AWS_ACCESS_KEY_ID",
    },
    secret_access_key: {
      type: String,
      default: "AWS_SECRET_ACCESS_KEY",
    },
    bucket_name: {
      type: String,
      default: "AWS_BUCKET_NAME",
    },
    cloudfront: {
      type: String,
      default: "AWS_CLOUDFRONT",
    },
  },
  do_config: {
    endpoint: {
      type: String,
      default: "DO_SPACES_ENDPOINT",
    },
    region: {
      type: String,
      default: "DO_SPACES_REGION",
    },
    access_key: {
      type: String,
      default: "DO_SPACES_KEY",
    },
    secret_key: {
      type: String,
      default: "DO_SPACES_SECRET",
    },
    bucket_name: {
      type: String,
      default: "DO_BUCKET_NAME",
    },
    cloudfront: {
      type: String,
      default: "DO_CLOUDFRONT",
    },
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("bucket", configurationSchema);
