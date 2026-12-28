import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text === "" ? [] : text.split("\n");
if (text.endsWith("\n")) lines.pop();

const kept: string[] = [];
for (const line of lines) {
  let i = 0;
  while (line[i] === " " || line[i] === "\t" || line[i] === "\r") i++;
  if (line[i] !== "{") continue;
  try {
    const value = JSON.parse(line);
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      kept.push(line);
    }
  } catch {
    // Not valid JSON, so the line is dropped.
  }
}

writeFileSync(
  "/output/" + name.replace(/\.in$/, ".out"),
  kept.length ? kept.join("\n") + "\n" : "",
);
