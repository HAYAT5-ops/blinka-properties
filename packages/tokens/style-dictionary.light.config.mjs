export default {
  usesDtcg: true,

  source: [
    "src/primitives.json",
    "src/components.json",
    "src/semantic.light.json"
  ],

  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "build/css/",
      prefix: "bk",
      files: [
        {
          destination: "tokens.light.css",
          format: "css/variables",
          options: {
            selector: ":root"
          }
        }
      ]
    }
  }
};