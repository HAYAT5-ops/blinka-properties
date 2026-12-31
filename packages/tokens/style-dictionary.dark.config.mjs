export default {
  usesDtcg: true,

  source: [
    "src/primitives.json",
    "src/components.json",
    "src/semantic.dark.json"
  ],

  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "build/css/",
      prefix: "bk",
      files: [
        {
          destination: "tokens.dark.css",
          format: "css/variables",
          options: {
            selector: '[data-theme="dark"]'
          }
        }
      ]
    }
  }
};