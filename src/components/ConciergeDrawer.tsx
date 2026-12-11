"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { weddingConfig, type GuestSide } from "@/config/wedding";

interface ConciergeDrawerProps {
  guestName: string | null;
  side: GuestSide;
}

const EVENT_CHIP_LABELS: Record<string, string> = {
  "mehendi-sundowner": "Mehendi",
  "sangeet-night": "Sangeet",
  "royal-baraat-pheras": "Wedding",
  "grand-reception": "Reception",
};

const GUEST_COUNT_OPTIONS = [
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5+", value: 5 },
];

interface ConfirmationState {
  fullName: string;
  attending: boolean;
  guestCount: number;
  eventLabels: string[];
  note: string;
  passCode: string;
}

function generateLocalPassCode(name: string): string {
  const clean = name
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, "G");
  const num = Math.floor(1000 + Math.random() * 9000);
  return `PJ27-${clean}-${num}`;
}

function RoyalEntryPass({
  confirmation,
  onEdit,
}: {
  confirmation: ConfirmationState;
  onEdit: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], [8, -8]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], [-8, 8]),
    springConfig
  );
  const sheenX = useSpring(
    useTransform(pointerX, [0, 1], [0, 100]),
    springConfig
  );
  const sheenY = useSpring(
    useTransform(pointerY, [0, 1], [0, 100]),
    springConfig
  );
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(230, 198, 103, 0.28) 0%, rgba(197, 155, 67, 0.08) 38%, transparent 70%)`
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  if (!confirmation.attending) {
    return (
      <motion.div
        key="regret-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-4 border border-[#DFD3BE] bg-[#FAF5EB] px-5 py-6 text-center"
      >
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A281D]">
          Response Recorded
        </p>
        <h3 className="mt-2 font-display text-[22px] font-semibold leading-snug text-[#1C1917]">
          Thank you for letting us know, {confirmation.fullName}.
        </h3>
        <p className="mt-2 font-serif italic text-[15px] text-[#4A433D]">
          You will be warmly missed in Gwalior &amp; Jaipur.
        </p>
        <button
          type="button"
          onClick={onEdit}
          className="mt-5 cursor-pointer font-sans text-[12px] font-medium text-[#7A281D] underline underline-offset-4 hover:text-[#621E15]"
        >
          Edit Response
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      key="royal-pass"
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mt-4 flex flex-col items-center"
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 900 }}
        className="w-full"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative overflow-hidden border border-[#C59B43]/75 bg-gradient-to-br from-[#2B1510] via-[#4D1D14] to-[#1F100C] p-4 text-[#FAF5EB] shadow-[0_18px_40px_-12px_rgba(28,25,23,0.55)]"
        >
          {/* Interactive gold-foil specular sheen */}
          <motion.div
            aria-hidden="true"
            style={{
              background: sheenBackground,
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Inner gold hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 border border-[#C59B43]/45"
          />

          <div className="relative z-10 flex items-center justify-between border-b border-[#C59B43]/30 pb-2.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#E6C667]" />
              <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E6C667]">
                Royal Entry Pass
              </span>
            </div>
            <span className="font-sans text-[10px] font-medium tracking-[0.14em] text-[#FAF5EB]/75">
              {weddingConfig.couple.hashtag}
            </span>
          </div>

          <div className="relative z-10 mt-3 text-center">
            <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#DFD3BE]/75">
              Honoured Guest
            </p>
            <h3 className="mt-0.5 font-display text-[22px] font-semibold leading-tight text-[#FAF5EB]">
              {confirmation.fullName}
            </h3>
            <p className="mt-1 font-sans text-[11px] font-medium text-[#E6C667]">
              Party of {confirmation.guestCount}{" "}
              {confirmation.guestCount === 1 ? "Guest" : "Guests"}
            </p>
          </div>

          {confirmation.eventLabels.length > 0 && (
            <div className="relative z-10 mt-3 flex flex-wrap justify-center gap-1.5">
              {confirmation.eventLabels.map((label) => (
                <span
                  key={label}
                  className="border border-[#C59B43]/45 bg-[#C59B43]/15 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-[#FAF5EB]"
                >
                  {label}
                </span>
              ))}
            </div>
          )}

          <div className="relative z-10 mt-3.5 flex items-center justify-between border-t border-[#C59B43]/30 pt-2.5 text-[10px]">
            <div>
              <p className="font-sans uppercase tracking-[0.16em] text-[#DFD3BE]/65">
                Feb 19 – 21, 2027
              </p>
              <p className="font-serif italic text-[12px] text-[#FAF5EB]/90">
                Gwalior &amp; Jaipur
              </p>
            </div>
            <div className="text-right">
              <p className="font-sans text-[9px] uppercase tracking-[0.16em] text-[#DFD3BE]/65">
                Pass Code
              </p>
              <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#E6C667]">
                {confirmation.passCode}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="mt-2.5 font-serif italic text-[13px] text-[#4A433D]">
        Tilt pass to catch the gold foil · Present at Palace Concierge
      </p>

      <button
        type="button"
        onClick={onEdit}
        className="mt-2 cursor-pointer font-sans text-[12px] font-medium text-[#7A281D] underline underline-offset-4 hover:text-[#621E15]"
      >
        Edit Response
      </button>
    </motion.div>
  );
}

export function ConciergeDrawer({ guestName, side }: ConciergeDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const visibleEvents = weddingConfig.events.filter(
    (ev) => side === "all" || ev.allowedSides.includes(side)
  );

  const [fullNameOverride, setFullNameOverride] = useState<string | null>(null);
  const fullName = fullNameOverride ?? guestName ?? "";
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState(true);
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>(() =>
    visibleEvents.map((e) => e.id)
  );
  const [guestCount, setGuestCount] = useState(2);
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(
    null
  );

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    setIsOpen(true);
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsOpen(false);
  };

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setIsOpen(false);
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const toggleEvent = (id: string) => {
    setSelectedEventIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }
    if (attending && selectedEventIds.length === 0) {
      setErrorMsg("Please select at least one event.");
      return;
    }

    setIsSubmitting(true);

    const chosenLabels = visibleEvents
      .filter((ev) => selectedEventIds.includes(ev.id))
      .map((ev) => EVENT_CHIP_LABELS[ev.id] ?? ev.title);

    let passCode = generateLocalPassCode(fullName.trim());

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          whatsapp: phone.trim(),
          attending,
          eventIds: attending ? selectedEventIds : [],
          guestCount: attending ? guestCount : 0,
          note: note.trim(),
          side,
          passCode,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { passCode?: string };
        if (typeof data.passCode === "string" && data.passCode.trim()) {
          passCode = data.passCode.trim();
        }
      }
    } catch {
      // Graceful fallback — still confirm locally with generated passCode
    } finally {
      setConfirmation({
        fullName: fullName.trim(),
        attending,
        guestCount,
        eventLabels: chosenLabels,
        note: note.trim(),
        passCode,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Sleek Frosted Bottom Bar */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[460px] -translate-x-1/2">
        <div className="flex items-center justify-between border-t border-[#DFD3BE] bg-[#FAF5EB]/92 px-5 py-3 backdrop-blur-md">
          <div>
            <p className="font-display text-[15px] font-semibold tracking-[-0.02em] leading-tight text-[#1C1917]">
              {weddingConfig.couple.brideFirst} &amp;{" "}
              {weddingConfig.couple.groomFirst}
            </p>
            <p className="mt-0.5 font-serif text-[12.5px] font-medium italic text-[#57534E]">
              Feb 19&ndash;21
            </p>
          </div>

          <button
            type="button"
            onClick={openDialog}
            aria-expanded={isOpen}
            className="group relative flex cursor-pointer items-center gap-2 overflow-hidden border border-[#D4AF37]/40 bg-[#7A281D] px-5 py-2.5 text-[#F6EFE2] shadow-[0_6px_20px_-6px_rgba(122,40,29,0.55)] transition-colors hover:bg-[#662017] before:pointer-events-none before:absolute before:inset-[3px] before:border before:border-[#D4AF37]/55 before:content-['']"
          >
            {/* Subtle diagonal brushed-gold light shimmer */}
            <motion.span
              aria-hidden="true"
              initial={{ x: "-140%", opacity: 0 }}
              animate={{
                x: ["-140%", "220%", "220%"],
                opacity: [0, 0.7, 0, 0],
              }}
              transition={{
                duration: 4.2,
                times: [0, 0.28, 0.38, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-[#F3D98B]/35 to-transparent"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
            >
              <path
                d="M12 3.2C13.6 6.2 14.3 8.8 14.3 11.2C14.3 13.6 13.3 15.6 12 17.2C10.7 15.6 9.7 13.6 9.7 11.2C9.7 8.8 10.4 6.2 12 3.2Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M12 17.2C8.6 16.5 6 14.5 4.5 11.5C6.8 10.8 9.2 11.4 10.9 13.1"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 17.2C15.4 16.5 18 14.5 19.5 11.5C17.2 10.8 14.8 11.4 13.1 13.1"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 19.6H16.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <span className="relative z-10 font-serif text-[11.5px] font-semibold uppercase tracking-[0.2em]">
              Send RSVP
            </span>
          </button>
        </div>
      </div>

      {/* Zero-Scroll Wedding Reply Card */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={titleId}
        className="cotton-paper m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-[420px] overflow-hidden border border-[#7A281D]/45 p-0 text-[#1C1917] shadow-[0_24px_60px_-14px_rgba(28,25,23,0.45)]"
      >
        <div className="relative px-5 pb-5 pt-5">
          {/* Inner gold hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border border-[#B8860B]/40"
          />

          {/* Close Button */}
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close RSVP sheet"
            className="absolute right-3.5 top-3.5 z-20 cursor-pointer p-1.5 text-[#4A433D] transition-colors hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Clean Header */}
          <div className="relative z-10 text-center">
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#B8860B]/60 bg-[#7A281D] font-ornate text-[10px] font-bold text-[#FAF5EB]">
              {weddingConfig.couple.monogram}
            </div>
            <h2
              id={titleId}
              className="mt-2 font-display text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#1C1917]"
            >
              Will you join us?
            </h2>
            <p className="mt-0.5 font-serif text-[14px] italic text-[#57534E]">
              Please let us know by Feb 5
            </p>
          </div>

          <AnimatePresence mode="wait">
            {confirmation ? (
              <RoyalEntryPass
                confirmation={confirmation}
                onEdit={() => setConfirmation(null)}
              />
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="relative z-10 mt-4 space-y-3"
              >
                {/* Name & Phone (fountain-pen bottom-ruled inputs) */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#4A433D]"
                    >
                      Your Name
                    </label>
                    <input
                      id="rsvp-name"
                      name="fullName"
                      type="text"
                      autoFocus
                      value={fullName}
                      onChange={(e) => setFullNameOverride(e.target.value)}
                      placeholder="Sharma Family"
                      className="mt-0.5 w-full rounded-none border-0 border-b border-[#7A281D]/40 bg-transparent px-0 py-1 font-sans text-[14px] text-[#1C1917] placeholder:text-[#4A433D]/45 focus:border-[#7A281D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-phone"
                      className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#4A433D]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="rsvp-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-0.5 w-full rounded-none border-0 border-b border-[#7A281D]/40 bg-transparent px-0 py-1 font-sans text-[14px] text-[#1C1917] placeholder:text-[#4A433D]/45 focus:border-[#7A281D] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Attendance Toggle */}
                <div>
                  <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#4A433D]">
                    Attendance
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending(true)}
                      className={`cursor-pointer border px-2.5 py-2 font-sans text-[12px] font-medium transition-colors ${
                        attending
                          ? "border-[#7A281D] bg-[#7A281D] text-[#FAF5EB]"
                          : "border-[#DFD3BE] bg-transparent text-[#4A433D] hover:border-[#7A281D]/50"
                      }`}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending(false)}
                      className={`cursor-pointer border px-2.5 py-2 font-sans text-[12px] font-medium transition-colors ${
                        !attending
                          ? "border-[#7A281D] bg-[#7A281D] text-[#FAF5EB]"
                          : "border-[#DFD3BE] bg-transparent text-[#4A433D] hover:border-[#7A281D]/50"
                      }`}
                    >
                      Regretfully Unable
                    </button>
                  </div>
                </div>

                {attending && (
                  <>
                    {/* 4 Compact Event Chips */}
                    <div>
                      <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#4A433D]">
                        Events Attending
                      </span>
                      <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                        {visibleEvents.map((ev) => {
                          const checked = selectedEventIds.includes(ev.id);
                          const label = EVENT_CHIP_LABELS[ev.id] ?? ev.title;
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              className={`cursor-pointer border px-1.5 py-1.5 text-center font-sans text-[12px] font-medium transition-colors ${
                                checked
                                  ? "border-[#7A281D] bg-[#7A281D] text-[#FAF5EB]"
                                  : "border-[#DFD3BE] bg-[#FAF5EB] text-[#4A433D] hover:border-[#7A281D]/50"
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Guest Count Inline Pills */}
                    <div>
                      <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#4A433D]">
                        Guests
                      </span>
                      <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                        {GUEST_COUNT_OPTIONS.map((opt) => {
                          const selected = guestCount === opt.value;
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => setGuestCount(opt.value)}
                              className={`cursor-pointer border py-1.5 font-sans text-[13px] font-medium transition-colors ${
                                selected
                                  ? "border-[#7A281D] bg-[#7A281D] text-[#FAF5EB]"
                                  : "border-[#DFD3BE] bg-[#FAF5EB] text-[#1C1917] hover:border-[#7A281D]/50"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Optional Single-Line Note */}
                <div>
                  <input
                    id="rsvp-note"
                    name="note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    aria-label="Optional note or dietary preference"
                    placeholder="Optional note or dietary preference"
                    className="w-full rounded-none border-0 border-b border-[#7A281D]/40 bg-transparent px-0 py-1 font-sans text-[13px] text-[#1C1917] placeholder:text-[#4A433D]/50 focus:border-[#7A281D] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="font-sans text-[12px] font-medium text-[#7A281D]">
                    {errorMsg}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer bg-[#7A281D] py-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#FAF5EB] transition-colors hover:bg-[#621E15] disabled:opacity-60"
                >
                  {isSubmitting ? "Confirming..." : "Confirm Attendance"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </dialog>
    </>
  );
}
