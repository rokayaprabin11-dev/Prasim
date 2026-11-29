import fs from "node:fs";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public");

/** True if "/images/…" exists under public/. Used to show real files only. */
export function publicFileExists(src: string | undefined): src is string {
  return Boolean(src) && fs.existsSync(path.join(publicDir, src as string));
}
