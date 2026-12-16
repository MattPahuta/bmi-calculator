// parse helper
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
