import Image from "next/image";
import Link from "next/link";
import type { MouseEventHandler } from "react";

export default function BrandLogo({
  onClick,
  className = "",
}: {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex items-center gap-3 text-2xl font-extrabold tracking-tight text-black ${className}`}
    >
      <Image
        src="/logo.png"
        alt="TemariCom logo"
        width={40}
        height={40}
        className="h-10 w-10 rounded-full object-cover"
      />
      <span>
        TemariCom<span className="text-gray-400">.</span>
      </span>
    </Link>
  );
}
