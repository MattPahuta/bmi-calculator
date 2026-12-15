// parse helper
// takes a typed string and returns a number or null if the string is empty of invalid
// - negative numbers are not allowed, so if the parsed number is negative, return null
// - if input string contains non-numberic characters (except for a signle decimal point or single comma), return null
// - if input string is empty or only whitespace, return null
// - if input string is "1.5", return 1.5
export function parseTypedNumber(input: string): number | null {
  const trimmedInput = input.trim();
  if (trimmedInput === "") {
    return null;
  }

  // Accept digits with at most one decimal point or comma.
  if (!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(trimmedInput)) {
    return null;
  }

  const normalizedInput = trimmedInput.replace(",", ".");
  const parsed = Number(normalizedInput);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}
