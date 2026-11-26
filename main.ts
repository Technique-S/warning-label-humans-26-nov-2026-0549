import { LABEL, isValid } from "./warning.ts";

// v2: reject stray control characters so the label stays exactly one printed line.
if (!isValid(LABEL)) {
  throw new Error("entry failed the 1-160 character gate");
}
if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(LABEL)) {
  throw new Error("a printed warning label must be a single line");
}
console.log(LABEL);
