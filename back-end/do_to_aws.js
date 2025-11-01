import { S3Client as AwsS3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import {
  S3Client as DoS3Client,
  ListObjectsV2Command,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import dotenv from "dotenv";
import stream from "stream";
import { pipeline } from "stream/promises";
import pLimit from "p-limit";
import { Upload } from "@aws-sdk/lib-storage";
dotenv.config();

const {
  DO_SPACES_BUCKET,
  DO_SPACES_REGION,
  DO_SPACES_ENDPOINT,
  DO_SPACES_KEY,
  DO_SPACES_SECRET,
  AWS_BUCKET_NAME,
  AWS_REGION,
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
  SOURCE_PREFIX = "",
  DEST_PREFIX = "",
} = process.env;

if (
  !DO_SPACES_BUCKET ||
  !DO_SPACES_KEY ||
  !DO_SPACES_SECRET ||
  !AWS_BUCKET_NAME ||
  !AWS_ACCESS_KEY_ID ||
  !AWS_SECRET_ACCESS_KEY
) {
  console.error("Missing required environment variables. Check .env");
  process.exit(1);
}

// DigitalOcean Space client (source)
const doClient = new DoS3Client({
  region: DO_SPACES_REGION,
  endpoint: `${DO_SPACES_ENDPOINT}`,
  credentials: {
    accessKeyId: DO_SPACES_KEY,
    secretAccessKey: DO_SPACES_SECRET,
  },
  forcePathStyle: false, // DO uses virtual-host style
});

// AWS S3 client (destination)
const awsClient = new AwsS3Client({
  region: AWS_REGION,
  credentials: {
    accessKeyId: AWS_ACCESS_KEY_ID,
    secretAccessKey: AWS_SECRET_ACCESS_KEY,
  },
});

async function listAllObjects(prefix = "") {
  let continuationToken = undefined;
  const objects = [];

  do {
    const resp = await doClient.send(
      new ListObjectsV2Command({
        Bucket: DO_SPACES_BUCKET,
        Prefix: prefix,
        ContinuationToken: continuationToken,
        MaxKeys: 1000,
      })
    );

    if (resp.Contents) {
      objects.push(...resp.Contents);
    }

    continuationToken = resp.IsTruncated
      ? resp.NextContinuationToken
      : undefined;
  } while (continuationToken);

  return objects;
}

async function copyObject(item) {
  const key = item.Key;
  if (!key) return;

  const sourceKey = key;
  const destKey = DEST_PREFIX + sourceKey;

  try {
    const getResp = await doClient.send(
      new GetObjectCommand({
        Bucket: DO_SPACES_BUCKET,
        Key: sourceKey,
      })
    );

    const upload = new Upload({
      client: awsClient,
      params: {
        Bucket: AWS_BUCKET_NAME,
        Key: destKey,
        Body: getResp.Body,
        ContentType: getResp.ContentType,
      },
      queueSize: 4,
      partSize: 5 * 1024 * 1024,
    });

    // **Progress listener yahan add karo**
    upload.on("httpUploadProgress", (progress) => {
      console.log(`Uploading ${sourceKey}:`, progress);
    });

    await upload.done();

    console.log(`✅ Copied: ${sourceKey} -> ${destKey}`);
  } catch (err) {
    console.error(`❌ Failed ${sourceKey}:`, err.message);
  }
}

async function main() {
  console.log("Listing source objects...");
  const objects = await listAllObjects(SOURCE_PREFIX);
  console.log(`Found ${objects.length} items to copy.`);

  const limit = pLimit(5); // concurrency, adjust as needed
  const tasks = objects.map((obj) => limit(() => copyObject(obj)));

  await Promise.all(tasks);
  console.log("✅ All done.");
}

main().catch((e) => {
  console.error("Fatal error:", e);
  process.exit(1);
});
