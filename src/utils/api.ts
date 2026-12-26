const RAW_BASE = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");

export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return RAW_BASE ? `${RAW_BASE}${normalized}` : normalized;
}

export function isStandaloneNativeWithoutApi(): boolean {
  if (typeof window === "undefined") return false;
  if (RAW_BASE) return false;
  const proto = window.location.protocol;
  const host = window.location.hostname;
  const hasCapacitor = Boolean(
    (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
  );
  return hasCapacitor || proto === "capacitor:" || proto === "file:" || (host === "localhost" && window.location.port === "");
}
