// Runs the browser engine (assets/hdt-sample.js + assets/hdt-live.js) in node, prints the ladder JSON.
// node materials/hdt-node.js > /tmp/node.json
const fs = require("fs"), vm = require("vm"), path = require("path");
const ctx = { window: {}, Math, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
for (const f of ["hdt-sample.js", "hdt-live.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "assets", f), "utf8").replace(/\(typeof window !== "undefined" \? window : this\)/, "(window)"), ctx);
}
console.log(JSON.stringify(ctx.window.HDT_ENGINE.ladder(), null, 1));
