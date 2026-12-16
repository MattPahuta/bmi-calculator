// parse helper
// takes a typed string and returns a number or null
/**
 * Rules:
 * - If input is empty string ("", "  "), return 0
 * - Accept one or no decimals ("1.5" return 1.5)
 * - Do not accept negative numbers ("-5" returns null)
 * - Do not accept non-numeric characters, 
 * - Commas not accepted for simplicity and consistency 
 */

export function parseTypedNumber(input: string): number | null {
  // trim value
  const trimmed = input.trim();
  // treat empty or whitespace-only strings as zero
  if (trimmed === "") return 0;
  // accept only non-negative integer or decimal values
  const regex = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
  if (!regex.test(trimmed)) return null;

  const number = Number(trimmed);

  return Number.isFinite(number) ? number : null;
}
