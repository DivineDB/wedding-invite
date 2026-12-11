export interface CalendarEventInput {
  id: string;
  title: string;
  coupleNames: string; // e.g., "Pragati & Rishab"
  startDateIso: string; // e.g., "2027-02-19T13:30:00+05:30"
  endDateIso: string; // e.g., "2027-02-19T17:30:00+05:30"
  venueName: string;
  venueAddress: string;
  dressCode: string;
  mapsUrl: string;
}

function formatIcsUtc(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date string for calendar export: ${isoString}`);
  }
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildEventIcsContent(event: CalendarEventInput): string {
  const now = formatIcsUtc(new Date().toISOString());
  const dtStart = formatIcsUtc(event.startDateIso);
  const dtEnd = formatIcsUtc(event.endDateIso);

  const safeUrl = event.mapsUrl.replace(/[\r\n]+/g, "").trim();
  const summary = `${event.title} — ${event.coupleNames}`;
  const location = `${event.venueName}, ${event.venueAddress}`;
  const description = `Dress Code: ${event.dressCode}\nVenue Map: ${safeUrl}`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pragati & Rishab Luxury Wedding Suite//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-2027@pragatiwedsrishab.in`,
    `DTSTAMP:${now}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `URL:${safeUrl}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcsText(`Reminder: ${summary} starts in 2 hours`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadEventIcs(event: CalendarEventInput): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const icsContent = buildEventIcsContent(event);
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${event.id}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
