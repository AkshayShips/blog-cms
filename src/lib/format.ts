// Fixed locale and UTC time zone so the date renders identically at build time,
// on the server and in every visitor's browser.
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
