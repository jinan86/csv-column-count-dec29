import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const INPUT_DIR = "/input";
const OUTPUT_DIR = "/output";

const COMMA = 0x2c;
const QUOTE = 0x22;
const LF = 0x0a;

function countFieldsPerLine(data: Buffer): string {
  if (data.length === 0) return "";

  const parts: string[] = [];
  let fields = 1;
  let inQuotes = false;

  for (let i = 0; i < data.length; i++) {
    const b = data[i];

    if (b === QUOTE) {
      if (inQuotes && i + 1 < data.length && data[i + 1] === QUOTE) {
        // Doubled quote inside quotes: one literal quote, flag stays on.
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (b === COMMA) {
      if (!inQuotes) fields++;
    } else if (b === LF) {
      parts.push(String(fields));
      fields = 1;
      inQuotes = false;
    }
    // Every other byte is ordinary field content.
  }

  // Input ends with a trailing LF, so the last line was already emitted.
  // If it somehow does not, still emit the pending line count.
  if (data[data.length - 1] !== LF) {
    parts.push(String(fields));
  }

  return parts.join("\n") + "\n";
}

// Defensive check only: unusual input (empty file, missing trailing LF,
// unterminated quotes, NUL/CR bytes) is still processed, never rejected.
function looksProcessable(data: Buffer): boolean {
  if (!Buffer.isBuffer(data)) return false;
  // Any byte sequence is acceptable to the scanner, including empty input.
  return data.length >= 0;
}

function main(): void {
  let names: string[] = [];
  try {
    names = readdirSync(INPUT_DIR);
  } catch {
    return;
  }

  const inputName = names.find((n) => n.endsWith(".in")) ?? names[0];
  if (!inputName) return;

  const id = inputName.endsWith(".in")
    ? inputName.slice(0, -".in".length)
    : inputName;

  let data: Buffer;
  try {
    data = readFileSync(join(INPUT_DIR, inputName));
  } catch {
    data = Buffer.alloc(0);
  }

  const output = looksProcessable(data) ? countFieldsPerLine(data) : "";

  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  } catch {
    // Directory may already exist; write below is the real test.
  }
  writeFileSync(join(OUTPUT_DIR, `${id}.out`), output);
}

main();
