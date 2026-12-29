// Reverse the lines of a text file, byte for byte.
//
// A line ends at a newline byte (0x0A) and nowhere else: a carriage
// return, a vertical tab, U+2028 and every other character belong to
// the line they stand in. The file is therefore handled as raw bytes
// from start to finish — never decoded as text — so a byte-order mark
// at the very start, NUL bytes, combining marks and characters outside
// the basic plane all keep exactly the bytes they arrived with.
//
// A newline at the end of the file ends its last line; no empty line
// follows it. A last line with no newline after it is still a line,
// and in the answer it receives one like every other line. So the
// answer is as long as the input, or one byte longer when the input
// has no final newline. An empty input gives an empty answer.
//
// Two ways in, same core:
//   node main.ts <path>   read that file, write the answer to stdout
//   node main.ts          read the one file in MAKEFUN_INPUT_DIR
//                         (default /input) and write the answer to
//                         the matching .out file in
//                         MAKEFUN_OUTPUT_DIR (default /output)

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  writeSync,
} from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function reverseLines(input) {
  const length = input.length;
  if (length === 0) {
    return Buffer.alloc(0);
  }

  // Where each line starts. A line starts at the beginning of the
  // file and right after every newline that is not the file's last
  // byte. Counting first lets the starts live in one typed array
  // sized exactly, even for a million lines.
  let lineCount = 1;
  for (let i = 0; i < length - 1; i++) {
    if (input[i] === LF) lineCount++;
  }
  const starts = new Int32Array(lineCount);
  let next = 0;
  starts[next++] = 0;
  for (let i = 0; i < length - 1; i++) {
    if (input[i] === LF) starts[next++] = i + 1;
  }

  // The answer holds every line once, each followed by one newline.
  const hasFinalNewline = input[length - 1] === LF;
  const output = Buffer.allocUnsafe(hasFinalNewline ? length : length + 1);

  // Copy the lines back to front into the one output buffer. Each
  // line's bytes are copied untouched; the newline that ended it in
  // the input is written after it here, and a last line that had no
  // newline gets the one extra byte at the end.
  let pos = 0;
  for (let line = lineCount - 1; line >= 0; line--) {
    const start = starts[line];
    // The line runs until its newline, or to the end of the file
    // for a last line without one.
    let end;
    if (line + 1 < lineCount) {
      end = starts[line + 1] - 1;
    } else {
      end = hasFinalNewline ? length - 1 : length;
    }
    if (end > start) {
      input.copy(output, pos, start, end);
      pos += end - start;
    }
    output[pos++] = LF;
  }
  return output;
}

const argPath = process.argv[2];
if (argPath) {
  // One synchronous write of the whole answer: nothing is left
  // buffered when the program ends, however large the file was.
  writeSync(1, reverseLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  for (const name of names) {
    const answer = reverseLines(readFileSync(join(inputDir, name)));
    writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), answer);
  }
}
