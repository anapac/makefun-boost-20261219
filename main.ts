import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const parsed = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as {
  posts: string[];
};
const links = parsed.posts.filter((url) => url.includes("x.com/leo_thoomaz/status/"));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "boost.txt"), links.join("\n") + "\n");
console.log(`19 Dec boost: ${links.length} post(s) ready`);
