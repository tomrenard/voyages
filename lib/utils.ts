import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// fr-FR skips the thousands space below 10 000 ("1400"); force it so every
// price reads the same ("1 400", "2 200").
export const formatEuros = (n: number) =>
  n.toLocaleString("fr-FR", { useGrouping: "always" });

/**
 * French typography. A no-break space keeps ? ! : ; » and « on the line of
 * their word, and a number on the line of its €, % or h (« 1 h 30 »). A narrow
 * no-break space groups thousands (« 7 000 »), the separator formatEuros gives.
 */
export function nbsp(text: string) {
  return text
    .replace(/ ([?!:;»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=[€%]|h(?!\p{L}))/gu, "$1\u00a0")
    .replace(/(\d)\u00a0h (?=\d)/g, "$1\u00a0h\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f");
}
