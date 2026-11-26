// The safety warning label that should come printed on every human being.
// Deadpan label form up front; the laugh lands on the last three words.
export const LABEL =
  "WARNING: Keep out of reach of children and adults who open with 'quick question' and attach a 40-tab spreadsheet.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 code points, not just whitespace.
export function isValid(text: string): boolean {
  const n = [...text].length;
  return n >= 1 && n <= 160 && text.trim().length > 0;
}
