// Lets `node --test` resolve the "@/..." alias from tsconfig and extensionless TypeScript imports.
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve as resolvePath } from "node:path";

const ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), "..");
const EXTENSIONS = [".ts", ".tsx", "/index.ts"];

function find(base) {
  if (/\.(ts|tsx|mjs|js|json)$/.test(base) && existsSync(base)) return pathToFileURL(base).href;
  for (const ext of EXTENSIONS) if (existsSync(base + ext)) return pathToFileURL(base + ext).href;
  return null;
}

registerHooks({
  resolve(specifier, context, next) {
    let url = null;
    if (specifier.startsWith("@/")) url = find(resolvePath(ROOT, specifier.slice(2)));
    else if (/^\.\.?\//.test(specifier) && context.parentURL?.startsWith("file:")) url = find(resolvePath(dirname(fileURLToPath(context.parentURL)), specifier));
    return next(url ?? specifier, context);
  },
});
