import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Formats an index as a film-style timecode, e.g. 3 -> "00:00:03:00" */
export function toTimecode(n: number): string {
  const ss = String(n % 60).padStart(2, "0");
  const mm = String(Math.floor(n / 60) % 60).padStart(2, "0");
  return `00:${mm}:${ss}:00`;
}

/** Formats a count as a two-digit reel/scene number, e.g. 4 -> "04" */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
