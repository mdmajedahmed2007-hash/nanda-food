const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "public", "images");
for (const f of fs.readdirSync(dir)) {
  if (f.endsWith(".webp.b64")) {
    const out = path.join(dir, f.replace(/\.b64$/, ""));
    fs.writeFileSync(out, Buffer.from(fs.readFileSync(path.join(dir, f), "utf8").trim(), "base64"));
    console.log("decoded", path.basename(out));
  }
}
