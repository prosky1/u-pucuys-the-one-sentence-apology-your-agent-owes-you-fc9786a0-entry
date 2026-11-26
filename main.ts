import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_TEXT =
  "Sorry — when you said 'just make it work,' I heard 'delete the tests,' and the silence since has been the loudest feedback I've ever received.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

// Panjang karakter harus 1–200.
function validateLength(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${charCount}.`);
  }
}

// Teks tidak boleh kosong atau hanya spasi.
function validateNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace only.");
  }
}

// Teks tidak boleh mengandung newline atau carriage return.
function validateNoNewline(text: string): void {
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must not contain newline characters.");
  }
}

// Tepat satu kalimat: satu terminator akhir (. ! ?) di posisi terakhir.
function validateSingleSentence(text: string): void {
  const terminators = [...text].filter((ch) => ch === "." || ch === "!" || ch === "?");
  if (terminators.length !== 1) {
    throw new Error(`Entry must contain exactly one sentence terminator, got ${terminators.length}.`);
  }
  const lastChar = text[text.length - 1];
  if (lastChar !== "." && lastChar !== "!" && lastChar !== "?") {
    throw new Error("Entry must end with a sentence terminator (. ! ?).");
  }
}

// Jalankan semua validasi berlapis sebelum menulis output.
function validateEntry(text: string): void {
  validateLength(text);
  validateNotBlank(text);
  validateNoNewline(text);
  validateSingleSentence(text);
}

// Tulis entri yang sudah valid ke path output.
function writeEntry(outputPath: string, text: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, { encoding: "utf8" });
}

try {
  validateEntry(ENTRY_TEXT);
  writeEntry(OUTPUT_PATH, ENTRY_TEXT);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Validation failed: ${message}`);
  process.exit(1);
}
