const sharedSource = [
  "src/primitives.json",
  "src/components.json"
];

const themePlatform = (theme) => ({
  transformGroup: "css",
  buildPath: "build/css/",
  prefix: "bk",
  files: [
    {
      destination: `tokens.${theme}.css`,
      format: "css/variables",
      options: {
        selector: theme === "light" ? ":root" : '[data-theme="dark"]'
      }
    }
  ]
});

export default {
  usesDtcg: true,

  platforms: {
    light: {
      ...themePlatform("light"),
      files: [
        {
          destination: "tokens.light.css",
          format: "css/variables",
          options: {
            selector: ":root"
          }
        }
      ]
    },

    dark: {
      transformGroup: "css",
      buildPath: "build/css/",
      prefix: "bk",
      source: [
        ...sharedSource,
        "src/semantic.dark.json"
      ],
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
  },

  source: [
    ...sharedSource,
    "src/semantic.light.json"
  ]
};