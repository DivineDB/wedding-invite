import type { WeddingEvent } from "@/config/wedding";
import {
  buildEventIcsContent,
  downloadEventIcs as downloadCanonicalIcs,
  type CalendarEventInput,
} from "@/utils/calendar";

export { buildEventIcsContent, type CalendarEventInput };

export function downloadEventIcs(
  event: WeddingEvent,
  coupleTitle: string
): void {
  downloadCanonicalIcs({
    id: event.id,
    title: event.title,
    coupleNames: coupleTitle,
    startDateIso: event.isoStart,
    endDateIso: event.isoEnd,
    venueName: event.venueName,
    venueAddress: event.venueAddress,
    dressCode: `${event.dressCodeTitle} — ${event.dressCodeNote}`,
    mapsUrl: event.mapsUrl,
  });
}
