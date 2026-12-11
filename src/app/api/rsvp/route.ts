import { NextResponse } from "next/server";
import { weddingConfig, type GuestSide } from "@/config/wedding";

interface RsvpRequestBody {
  fullName?: unknown;
  whatsapp?: unknown;
  attending?: unknown;
  eventIds?: unknown;
  guestCount?: unknown;
  note?: unknown;
  side?: unknown;
  passCode?: unknown;
}

const VALID_SIDES: ReadonlySet<GuestSide> = new Set([
  "all",
  "bride",
  "groom",
  "vip",
]);

function createFallbackPassCode(name: string): string {
  const clean = name
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, "G");
  const num = Math.floor(1000 + Math.random() * 9000);
  return `PJ27-${clean}-${num}`;
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: `${weddingConfig.couple.brideFirst} & ${weddingConfig.couple.groomFirst} RSVP`,
    eventsCount: weddingConfig.events.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RsvpRequestBody;

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const whatsapp =
      typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const attending =
      typeof body.attending === "boolean" ? body.attending : true;
    const eventIds = Array.isArray(body.eventIds)
      ? body.eventIds.filter(
          (id): id is string => typeof id === "string" && id.trim().length > 0
        )
      : [];

    if (
      !fullName ||
      whatsapp.replace(/\D/g, "").length < 8 ||
      (attending && eventIds.length === 0)
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please provide your name, phone number, and at least one event if attending.",
        },
        { status: 400 }
      );
    }

    const guestCount =
      typeof body.guestCount === "number" &&
      Number.isFinite(body.guestCount) &&
      body.guestCount >= 1
        ? Math.min(Math.floor(body.guestCount), 20)
        : 1;

    const note = typeof body.note === "string" ? body.note.trim() : "";

    const side: GuestSide =
      typeof body.side === "string" && VALID_SIDES.has(body.side as GuestSide)
        ? (body.side as GuestSide)
        : "all";

    const passCode =
      typeof body.passCode === "string" && body.passCode.trim().length > 0
        ? body.passCode.trim()
        : createFallbackPassCode(fullName);

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseKey) {
      const sbRes = await fetch(`${supabaseUrl}/rest/v1/rsvps`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          full_name: fullName,
          whatsapp,
          attending,
          event_ids: attending ? eventIds : [],
          guest_count: attending ? guestCount : 0,
          arrival_details: note,
          side,
          pass_code: passCode,
        }),
      });

      if (!sbRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Failed to persist RSVP to Supabase." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        passCode,
        attending,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
