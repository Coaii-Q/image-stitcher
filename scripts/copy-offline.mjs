import { mkdir, copyFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "dist-offline/index.html");
const destDir = resolve(root, "dist/download");
const dest = resolve(destDir, "image-stitcher-offline.html");

await mkdir(destDir, { recursive: true });
await copyFile(src, dest);

console.log("Copied offline build to dist/download/image-stitcher-offline.html");
