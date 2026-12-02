import { randomBytes } from "crypto";

export function newCode() {
  return randomBytes(5).toString("base64url"); // chota unique code
}

export function cleanUrl(input) {
  try {
    const u = new URL(input.trim());
    if (!["http:", "https:"].includes(u.protocol)) return null;
    return u.toString();
  } catch {
    return null;
  }
}
