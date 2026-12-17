/**
 * Deterministic one-line entry writer.
 *
 * The text is fixed in source so every run produces byte-identical
 * output: the excuse, one trailing newline, UTF-8 encoded.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MIN_LENGTH: number = 1;
const MAX_LENGTH: number = 280;
const FALLBACK_DIR: string = "/output";
const FILE_NAME: string = "entry.txt";

const LINE: string =
  "I did not vanish; I saw one gust auditioning for a promotion and chose a career indoors.";

function assertUsableLine(candidate: string): void {
  const length: number = [...candidate].length;
  const withinGate: boolean = length >= MIN_LENGTH && length <= MAX_LENGTH;
  if (!withinGate) {
    throw new RangeError(`line length ${length} is outside 1-280`);
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("line must be a single line without internal newlines");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
}

function main(): void {
  assertUsableLine(LINE);
  const destination: string = process.env.MAKEFUN_OUTPUT_DIR || FALLBACK_DIR;
  mkdirSync(destination, { recursive: true });
  writeFileSync(resolve(destination, FILE_NAME), `${LINE}\n`, {
    encoding: "utf8",
  });
}

main();
