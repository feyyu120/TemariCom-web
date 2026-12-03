function AppStoreIcon() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 40 40">
      <path
        d="M25.8 20.5c0-3.1 2.5-4.6 2.6-4.7-1.5-2.2-3.8-2.5-4.6-2.5-1.9-.2-3.7 1.1-4.7 1.1s-2.4-1.1-4-1.1c-2.1 0-4.1 1.2-5.2 3.1-2.2 3.8-.6 9.3 1.5 12.4 1 1.5 2.2 3 3.8 2.9 1.5-.1 2.1-1 4-1s2.4 1 4 1c1.7 0 2.7-1.5 3.7-3 1.2-1.7 1.7-3.3 1.7-3.4-.1 0-3.2-1.2-3.2-4.8Z"
        fill="white"
      />
      <path
        d="M22.8 10.6c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.9.9-3.8 2-.8.9-1.5 2.5-1.3 3.9 1.5.1 2.9-.7 3.8-1.8Z"
        fill="white"
      />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg aria-hidden="true" className="h-9 w-9" viewBox="0 0 40 40">
      <path d="M8 5.5v29l15-14.5L8 5.5Z" fill="#4285F4" />
      <path d="m8 5.5 19 10.8-4 3.7L8 5.5Z" fill="#34A853" />
      <path d="m23 20 4 3.7L8 34.5 23 20Z" fill="#EA4335" />
      <path d="m23 20 4-3.7 4.6 2.6c1 .6 1 1.6 0 2.2L27 23.7 23 20Z" fill="#FBBC04" />
    </svg>
  );
}

function StoreBadge({
  icon,
  name,
}: {
  icon: "app-store" | "google-play";
  name: string;
}) {
  return (
    <button
      type="button"
      disabled
      aria-label={`${name}, coming soon`}
      className="inline-flex min-w-48 cursor-not-allowed items-center gap-3 rounded-md border border-slate-500 bg-black px-4 py-2.5 text-left text-white shadow-sm"
    >
      {icon === "app-store" ? <AppStoreIcon /> : <GooglePlayIcon />}
      <span>
        <span className="block text-xs text-slate-300">Coming soon</span>
        <span className="block font-semibold">{name}</span>
      </span>
    </button>
  );
}

export default function StoreBadges() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <StoreBadge icon="google-play" name="Google Play" />
      <StoreBadge icon="app-store" name="App Store" />
    </div>
  );
}
