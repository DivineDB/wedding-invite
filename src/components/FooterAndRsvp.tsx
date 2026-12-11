"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { weddingConfig, type GuestSide } from "@/config/wedding";

interface FooterAndRsvpProps {
  guestName: string | null;
  side: GuestSide;
}

const EVENT_CHIPS = [
  { id: "mehendi-sundowner", label: "Mehendi" },
  { id: "sangeet-night", label: "Sangeet" },
  { id: "royal-baraat-pheras", label: "Wedding" },
  { id: "grand-reception", label: "Reception" },
];

const GUEST_COUNTS = [
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5+", value: 5 },
];

interface ConfirmationResult {
  fullName: string;
  attending: boolean;
  guestCount: number;
  passCode: string;
}

export function FooterAndRsvp({ guestName, side }: FooterAndRsvpProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState(guestName ?? "");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState(true);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    EVENT_CHIPS.map((e) => e.id)
  );
  const [guestCount, setGuestCount] = useState(2);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(
    null
  );

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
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
    if (attending && selectedEvents.length === 0) {
      setErrorMsg("Please select at least one celebration.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          whatsapp: phone.trim(),
          attending,
          eventIds: attending ? selectedEvents : [],
          guestCount: attending ? guestCount : 1,
          side,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Unable to record RSVP. Please try again.");
        setSubmitting(false);
        return;
      }

      setConfirmation({
        fullName: fullName.trim(),
        attending,
        guestCount,
        passCode: data.passCode ?? "PJ27-GUEST",
      });
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Seamless Cobalt Jharokha Finale */}
      <footer className="relative flex min-h-[100dvh] flex-col justify-end bg-[#F7F2E7] pt-10 text-center">
        {/* Clean text in open ivory sky directly above the blue domes */}
        <div className="relative z-10 px-6 pb-2">
          <p className="font-sans text-[12px] font-medium tracking-[0.08em] text-[#1C1917]">
            With love &amp; blessings,
          </p>
          <p className="font-sculptural mt-1 text-[26px] font-semibold text-[#7A281D]">
            {weddingConfig.couple.brideFirst} &amp; {weddingConfig.couple.groomFirst}
          </p>
          <p className="mt-1 font-sans text-[12px] font-semibold tracking-[0.14em] text-[#1E3A8A]">
            {weddingConfig.couple.hashtag}
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <img
            src="/art/jharokha-footer.png"
            alt="Cobalt-blue Rajasthani jharokha arcade with miniature dancers"
            className="block h-auto w-full object-contain mix-blend-multiply"
          />
        </div>
      </footer>

      {/* Sleek Frosted-Ivory Bottom Bar & Single-Screen Reply Card */}
      <div className="sticky bottom-0 z-30 w-full">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="rsvp-sheet"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-3 mb-2 max-h-[84dvh] overflow-y-auto rounded-2xl border border-[#7A281D]/25 bg-[#FAF5EB] p-5 shadow-[0_-12px_36px_rgba(28,25,23,0.2)]"
            >
              <div className="flex items-center justify-between border-b border-[#7A281D]/15 pb-3">
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                    Patrika Reply Card
                  </p>
                  <h3 className="font-sculptural text-[20px] font-semibold text-[#7A281D]">
                    Kindly Respond
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close RSVP card"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#7A281D]/20 bg-[#F7F2E7] text-[#7A281D] transition-colors hover:bg-[#D8C7A8]/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {confirmation ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#1E3A8A] text-[#F7F2E7]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="font-sculptural mt-3 text-[22px] font-semibold text-[#7A281D]">
                    {confirmation.attending
                      ? "We Look Forward to Welcoming You"
                      : "Thank You for Your Blessings"}
                  </h4>
                  <p className="mt-1.5 font-sans text-[13px] text-[#1C1917]">
                    {confirmation.fullName}
                    {confirmation.attending
                      ? ` · Party of ${confirmation.guestCount}`
                      : ""}
                  </p>
                  <div className="mt-4 inline-block rounded-lg border border-[#C6922C]/70 bg-[#F7F2E7] px-4 py-1.5 font-sans text-[12px] font-semibold tracking-[0.14em] text-[#7A281D]">
                    {confirmation.passCode}
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="cursor-pointer font-sans text-[12px] font-semibold text-[#1E3A8A] underline underline-offset-4"
                    >
                      Update Response
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                  <div className="grid grid-cols-1 gap-2.5">
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="mb-1 block font-sans text-[12px] font-semibold text-[#1C1917]"
                      >
                        Full Name
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sharma Family"
                        className="w-full rounded-xl border border-[#7A281D]/25 bg-[#F7F2E7] px-3.5 py-2 font-sans text-[13px] text-[#1C1917] placeholder:text-[#1C1917]/45 focus:border-[#7A281D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-phone"
                        className="mb-1 block font-sans text-[12px] font-semibold text-[#1C1917]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="rsvp-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#7A281D]/25 bg-[#F7F2E7] px-3.5 py-2 font-sans text-[13px] text-[#1C1917] placeholder:text-[#1C1917]/45 focus:border-[#7A281D] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Attending Toggle */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending(true)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 font-sans text-[12px] font-semibold transition-colors ${
                        attending
                          ? "border-[#7A281D] bg-[#7A281D] text-[#F7F2E7]"
                          : "border-[#7A281D]/25 bg-[#F7F2E7] text-[#1C1917]"
                      }`}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending(false)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 font-sans text-[12px] font-semibold transition-colors ${
                        !attending
                          ? "border-[#7A281D] bg-[#7A281D] text-[#F7F2E7]"
                          : "border-[#7A281D]/25 bg-[#F7F2E7] text-[#1C1917]"
                      }`}
                    >
                      Sending Blessings
                    </button>
                  </div>

                  {attending && (
                    <>
                      <div>
                        <p className="mb-1.5 font-sans text-[12px] font-semibold text-[#1C1917]">
                          Celebrations Attending
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {EVENT_CHIPS.map((chip) => {
                            const active = selectedEvents.includes(chip.id);
                            return (
                              <button
                                key={chip.id}
                                type="button"
                                onClick={() => toggleEvent(chip.id)}
                                className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-sans text-[12px] font-medium transition-colors ${
                                  active
                                    ? "border-[#1E3A8A] bg-[#1E3A8A] text-[#F7F2E7]"
                                    : "border-[#7A281D]/20 bg-[#F7F2E7] text-[#1C1917]"
                                }`}
                              >
                                {chip.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="mb-1.5 font-sans text-[12px] font-semibold text-[#1C1917]">
                          Number of Guests
                        </p>
                        <div className="grid grid-cols-5 gap-1.5">
                          {GUEST_COUNTS.map((opt) => (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => setGuestCount(opt.value)}
                              className={`cursor-pointer rounded-lg border py-1.5 font-sans text-[12px] font-semibold transition-colors ${
                                guestCount === opt.value
                                  ? "border-[#7A281D] bg-[#7A281D] text-[#F7F2E7]"
                                  : "border-[#7A281D]/20 bg-[#F7F2E7] text-[#1C1917]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {errorMsg && (
                    <p className="font-sans text-[12px] font-medium text-[#7A281D]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-xl bg-[#7A281D] py-2.5 font-sans text-[13px] font-semibold text-[#F7F2E7] transition-all hover:bg-[#621E15] active:scale-[0.99] disabled:opacity-60"
                  >
                    {submitting ? "Recording..." : "Confirm Attendance"}
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sleek Frosted-Ivory Bottom Bar with Double-Gold-Bordered RSVP Now Button */}
        <div className="flex items-center justify-between border-t border-[#7A281D]/15 bg-[#F7F2E7]/90 px-5 py-3 backdrop-blur-md">
          <div>
            <p className="font-sculptural text-[15px] font-semibold text-[#7A281D]">
              {weddingConfig.couple.brideFirst} &amp; {weddingConfig.couple.groomFirst}
            </p>
            <p className="font-sans text-[12px] font-medium text-[#1C1917]">
              Feb 19&ndash;21 &middot; Shahdol &amp; Satara
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="relative cursor-pointer rounded-xl border border-[#C6922C] bg-[#7A281D] p-[2px] shadow-sm transition-all hover:bg-[#621E15] active:scale-95"
          >
            <span className="block rounded-[9px] border border-[#C6922C]/75 px-4 py-1.5 font-sans text-[13px] font-semibold text-[#F7F2E7]">
              {isOpen ? "Close" : "RSVP Now"}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
