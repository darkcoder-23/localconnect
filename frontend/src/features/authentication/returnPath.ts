const LOCAL_ORIGIN = "https://localconnect.invalid";

export function getSafeReturnPath(value: string | null): string | null {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\u0000-\u001f]/.test(value)
  ) {
    return null;
  }

  try {
    const url = new URL(value, LOCAL_ORIGIN);
    if (url.origin !== LOCAL_ORIGIN || url.username || url.password) {
      return null;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

export function getAuthIntent(value: string | null) {
  return value === "professional" || value === "broker" ? value : null;
}

export function maskEmail(email: string) {
  const [name, domain] = email.split("@");
  if (!name || !domain) {
    return "your email address";
  }
  return `${name.slice(0, 1)}${"*".repeat(Math.min(Math.max(name.length - 1, 3), 8))}@${domain}`;
}
