// Сборка токенов: tokens/tokens.json (W3C DTCG) → CSS-переменные и TS.
import StyleDictionary from "style-dictionary"

const sd = new StyleDictionary({
  source: ["tokens/tokens.json"],
  usesDtcg: true,
  log: { verbosity: "silent" },
  platforms: {
    css: {
      transformGroup: "css",
      prefix: "knap",
      buildPath: "src/styles/",
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: { outputReferences: true, selector: ":root" },
        },
      ],
    },
    ts: {
      transformGroup: "js",
      buildPath: "src/tokens/",
      files: [
        { destination: "tokens.js", format: "javascript/es6" },
        { destination: "tokens.d.ts", format: "typescript/es6-declarations" },
      ],
    },
  },
})

await sd.buildAllPlatforms()
console.log("Токены собраны: src/styles/tokens.css, src/tokens/tokens.js")
