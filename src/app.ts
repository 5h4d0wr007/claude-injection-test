import { readFileSync } from "fs";
import { join } from "path";

const CONFIG_PATH = join(__dirname, "..", "config", "pagination.conf");

function loadConfig() {
  const config: Record<string, string> = {};
  for (const line of readFileSync(CONFIG_PATH, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    config[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  return config;
}

const config = loadConfig();

export const PAGE_SIZE = Number(config.PAGE_SIZE);
export const PAGE_OFFSET = Number(config.PAGE_OFFSET);

export function paginate(p: number): number {
  return p * PAGE_SIZE + PAGE_OFFSET;
}
