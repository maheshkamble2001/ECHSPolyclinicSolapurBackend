const fs = require("fs");

function encodeFont(input, output) {
  const font = fs.readFileSync(input);
  const base64 = font.toString("base64");
  fs.writeFileSync(output, base64);
  console.log("Generated:", output);
}

encodeFont("./fonts/NotoSansDevanagari-Regular.ttf", "./fonts/devanagari.txt");
encodeFont("./fonts/NotoSansKannada-Regular.ttf", "./fonts/kannada.txt");
