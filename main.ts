// CSV column count: for each line of the one input file, write how many
// CSV fields it holds. A field ends at a comma that stands outside
// double quotes, so a line's field count is one plus its outside-quote
// commas; an empty line has one field.
//
// The scanner, taken to the letter: a double-quote toggles the
// inside-quotes flag wherever it stands, EXCEPT that a double-quote
// immediately followed by another double-quote while inside quotes
// consumes both as one literal quote and leaves the flag on. Only the
// bytes for comma (44), double-quote (34) and LF (10) mean anything;
// every other byte -- backslash, single quote, tab, control characters,
// the bytes of multi-byte UTF-8 characters, a byte-order mark, NUL --
// is ordinary line content. That is why the file is scanned as bytes:
// no UTF-8 sequence contains a byte below 128, so those three bytes
// can only be the characters themselves.
//
// A line ends at an LF and nowhere else. The flag starts off again on
// every line, even when the line before left a quote unclosed. The
// file ends with one trailing LF and no line follows it, so an empty
// last line shows up as two LFs at the end and still gets its count.

const fs = require("fs");
const path = require("path");

function main() {
  const names = fs.readdirSync("/input");
  let name = "";
  for (const candidate of names) {
    if (candidate.endsWith(".in")) {
      name = candidate;
      break;
    }
  }

  const data = fs.readFileSync(path.join("/input", name));
  const length = data.length;
  const counts = [];

  let fields = 1;
  let quoted = false;

  for (let i = 0; i < length; i++) {
    const byte = data[i];
    if (byte === 34) {
      // A doubled double-quote inside quotes is one literal quote:
      // consume both and keep the flag on. Any other double-quote
      // toggles the flag.
      if (quoted && i + 1 < length && data[i + 1] === 34) {
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (byte === 44) {
      if (!quoted) {
        fields++;
      }
    } else if (byte === 10) {
      counts.push(fields);
      fields = 1;
      quoted = false;
    }
  }

  // The brief guarantees a trailing LF; this only guards a file that
  // somehow lacks one, so its last line is still counted.
  if (length > 0 && data[length - 1] !== 10) {
    counts.push(fields);
  }

  fs.mkdirSync("/output", { recursive: true });
  const outName = name.slice(0, -3) + ".out";
  const text = counts.length > 0 ? counts.join("\n") + "\n" : "";
  fs.writeFileSync(path.join("/output", outName), text);
}

main();
