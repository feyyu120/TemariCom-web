import { colors } from "@/config/colors";

function GooglePlayIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
      <path d="M3.20 2.90 L12.83 12.00 L3.20 21.10 Z" fill="currentColor" />
      <path d="M4.00 2.10 L15.93 9.07 L13.60 11.26 Z" fill="currentColor" />
      <path d="M4.00 21.90 L13.60 12.74 L15.93 14.93 Z" fill="currentColor" />
      <path d="M16.88 9.60 L20.80 12.00 L16.88 14.40 L14.37 12.00 Z" fill="currentColor" />
    </svg>
  );
}

export default function StoreBadges() {
  return (
    <button
      type="button"
      disabled
      aria-label="Google Play"
      style={{
        borderColor: colors.white,
        color: colors.white,
      }}
      className="inline-flex h-[56px] cursor-not-allowed items-center justify-center gap-3 rounded-full border px-7 text-lg font-bold transition"
    >
      <GooglePlayIcon />
      <span>Google Play</span>
    </button>
  );
}
