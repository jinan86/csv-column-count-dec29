# CSV Column Count

[![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/jinan86/csv-column-count-dec29/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/jinan86/csv-column-count-dec29/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Entry for the make.fun competition
[First to pass: CSV column count](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
($2, deadline 31 Dec 2026 16:00 WIB).

Running `node main.ts` reads the one `<id>.in` file in `/input` and
writes `<id>.out` in `/output`: one integer per input line, the number
of CSV fields that line holds. A field ends at a comma outside double
quotes, so the count is one plus the outside-quote commas; an empty
line has one field.

The program scans the file's bytes once with the brief's scanner: a
double-quote toggles the inside-quotes flag wherever it stands, except
that a doubled double-quote inside quotes is one literal quote and
leaves the flag on. Only comma, double-quote and LF bytes mean
anything; a line ends at an LF and nowhere else, and the flag starts
off again on every line. Built-in modules only, no network.
