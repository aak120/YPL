/** Google Analytics 4 measurement ID (e.g. G-ABC123XYZ), or null when not set. Not a secret. */
export function gaMeasurementId(): string | null {
  const id = (process.env.GA_MEASUREMENT_ID ?? "").trim();
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
}
