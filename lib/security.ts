export function hasTrustedOrigin(originHeader: string | null, requestUrl: string): boolean {
  if (!originHeader) return false;

  try {
    const origin = new URL(originHeader);
    const target = new URL(requestUrl);
    const localDevelopment = target.hostname === "localhost" || target.hostname === "127.0.0.1";
    if (target.protocol !== "https:" && !(localDevelopment && target.protocol === "http:")) return false;
    return origin.origin === target.origin;
  } catch {
    return false;
  }
}
