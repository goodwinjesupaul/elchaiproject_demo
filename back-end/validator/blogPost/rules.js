const rules = {
  "blogPost[en][title]": {
    required: true,
  },
  "blogPost[slug]": {
    required: true,
  },
  "blogPost[en][shortDescription]": {
    required: true,
  },
  "blogPost[en][content]": {
    required: true,
  },
  "sectionSeo[en][metaTitle]": {
    required: true,
  },
  "sectionSeo[en][metaDescription]": {
    required: true,
  },
  "blogPost[author]": {
    required: true,
  },
  "blogPost[category]": {
    required: true,
  },
};
module.exports = rules;
