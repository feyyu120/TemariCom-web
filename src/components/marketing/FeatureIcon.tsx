import type { ReactNode } from "react";

export type FeatureIconName =
  | "learning"
  | "tutors"
  | "campus"
  | "opportunities"
  | "community"
  | "lost-found"
  | "marketplace";

const icons: Record<FeatureIconName, ReactNode> = {
  learning: (
    <>
      <path d="M12 7v14" />
      <path d="M3 18V5a1 1 0 0 1 1-1h4a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H4a1 1 0 0 0-1 0Z" />
      <path d="M21 18V5a1 1 0 0 0-1-1h-4a4 4 0 0 0-4 4" />
    </>
  ),
  tutors: (
    <>
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3.5 2.7 8.5 2.7 12 0v-5" />
      <path d="M22 10v6" />
    </>
  ),
  campus: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01" />
      <path d="M10 21v-4h4v4" />
    </>
  ),
  opportunities: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
    </>
  ),
  community: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  "lost-found": (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4M8 11h6M11 8v6" />
    </>
  ),
  marketplace: (
    <>
      <path d="M3 10h18l-2 11H5L3 10Z" />
      <path d="m8 10 4-7 4 7M8 14v3M12 14v3M16 14v3" />
    </>
  ),
};

export default function FeatureIcon({ name }: { name: FeatureIconName }) {
  return (
    <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
      <svg
        aria-hidden="true"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        {icons[name]}
      </svg>
    </span>
  );
}
