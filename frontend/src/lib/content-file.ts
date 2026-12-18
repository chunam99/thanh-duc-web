import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { SiteContent } from "./types";

const dataDirectory = join(process.cwd(), "data");
const contentPath = join(dataDirectory, "content.json");

export async function readContentFile(): Promise<SiteContent> {
  const raw = await readFile(contentPath, "utf8");
  return JSON.parse(raw) as SiteContent;
}

export async function writeContentFile(content: SiteContent): Promise<void> {
  await mkdir(dataDirectory, { recursive: true });
  await writeFile(contentPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}
