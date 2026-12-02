// Packages the desktop app: node electron/pack.cjs [win32|darwin|linux] [x64|arm64]
const { execSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const platform = process.argv[2] || process.platform;
const arch = process.argv[3] || "x64";
const root = path.join(__dirname, "..");
const stage = path.join(os.tmpdir(), "ai-vision-desktop");
fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });
for (const f of ["main.cjs", "package.json"]) fs.copyFileSync(path.join(__dirname, f), path.join(stage, f));
fs.cpSync(path.join(root, "dist"), path.join(stage, "dist"), { recursive: true });
const version = execSync("npm view electron version").toString().trim();
const icon = path.join(root, "public", "favicon.png");
execSync(
  `npx -y @electron/packager "${stage}" "AI Vision Command Center" --platform=${platform} --arch=${arch} --electron-version=${version} --out="${path.join(root, "release")}" --overwrite --icon="${icon}"`,
  { stdio: "inherit" },
);
console.log(`Done: see the release folder.`);
