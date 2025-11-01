const writeHomeWebsiteJSON = require("./utils/writeHomeWebsiteJSON");
const writeGeneralWebsiteJSON = require("./utils/writeGeneralWebsiteJSON");
const writeAboutWebsiteJSON = require("./utils/writeAboutWebsiteJSON");
const writeSolutiontWebsiteJSON = require("./utils/writeSolutiontWebsiteJSON");
const writeTechnologyWebsiteJSON = require("./utils/writeTechnologyWebsiteJSON");
const writeTermpolicyWebsiteJSON = require("./utils/writeTermPolicyWebsiteJSON");
const writeNewsblogWebsiteJSON = require("./utils/writeNewsblogWebsiteJSON");
const writeNewsblogPagesWebsiteJSON = require("./utils/writeNewsblogPagesWebsiteJSON");
const writeSolutiontPostWebsiteJSON = require("./utils/writeSolutiontPostWebsiteJSON");
const writeTechnologPostWebsiteJSON = require("./utils/writeTechnologPostWebsiteJSON");
const writeinvestorRelationsWebsiteJSON = require("./utils/writeinvestorRelationsWebsiteJSON");
const writeContactWebsiteJSON = require("./utils/writeContactWebsiteJSON");

// Map available functions
const functionsMap = {
  writeHomeWebsiteJSON,
  writeGeneralWebsiteJSON,
  writeAboutWebsiteJSON,
  writeSolutiontWebsiteJSON,
  writeTechnologyWebsiteJSON,
  writeTermpolicyWebsiteJSON,
  writeNewsblogWebsiteJSON,
  writeNewsblogPagesWebsiteJSON,
  writeSolutiontPostWebsiteJSON,
  writeTechnologPostWebsiteJSON,
  writeinvestorRelationsWebsiteJSON,
  writeContactWebsiteJSON,
};
// node test.js writeHomeWebsiteJSON
// node test.js writeGeneralWebsiteJSON
// node test.js writeAboutWebsiteJSON
// node test.js writeSolutiontWebsiteJSON
// node test.js writeTechnologyWebsiteJSON
// node test.js writeTermpolicyWebsiteJSON
// node test.js writeNewsblogWebsiteJSON
// node test.js writeNewsblogPagesWebsiteJSON
// node test.js writeSolutiontPostWebsiteJSON
// node test.js writeTechnologPostWebsiteJSON
// node test.js writeinvestorRelationsWebsiteJSON
// node test.js writeContactWebsiteJSON

// Parse command line arguments
const funcName = process.argv[2]; // e.g., "writeAboutWebsiteJSON"
const slug = process.argv[3]; // e.g., "my-post-slug"

// Functions that need a slug argument
const slugFunctions = [
  "writeNewsblogPagesWebsiteJSON",
  "writeSolutiontPostWebsiteJSON",
  "writeTechnologPostWebsiteJSON",
];

if (funcName && functionsMap[funcName]) {
  console.log(`🚀 Running: ${funcName}`);
  if (slugFunctions.includes(funcName) && slug) {
    functionsMap[funcName](slug);
  } else {
    functionsMap[funcName]();
  }
} else {
  console.log("⚡ Running all functions...");
  for (const key in functionsMap) {
    if (slugFunctions.includes(key)) {
      console.warn(`⚠️ Skipping ${key} (requires slug).`);
    } else {
      functionsMap[key]();
    }
  }
}
