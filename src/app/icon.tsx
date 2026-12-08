import { readFileSync } from "node:fs";
import { join } from "node:path";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const icon = readFileSync(join(process.cwd(), "public/brand/icon.png"));
  return new Response(new Uint8Array(icon), { headers: { "Content-Type": contentType } });
}
