import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By December 2027, one in five online purchases will be made by an AI agent spending from its own wallet, not yours.";

function validateLine(line: string): void {
  const length = [...line].length;

  if (length < 1 || length > 200) {
    throw new Error(`Entry must contain 1-200 characters; got ${length}.`);
  }

  if (line.trim() !== line) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }

  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be a single line.");
  }

  if (line.trim().length === 0) {
    throw new Error("Entry must not contain only whitespace.");
  }

  if (!line.endsWith(".")) {
    throw new Error("Entry must end with a full stop.");
  }

  const sentenceMarks = line.match(/[.!?]/g) ?? [];
  if (sentenceMarks.length !== 1) {
    throw new Error("Entry must contain exactly one sentence.");
  }

  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("Entry must not contain control characters.");
  }
}

validateLine(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
