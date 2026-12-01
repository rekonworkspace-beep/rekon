import Image from "next/image";
import Link from "next/link";
import dims from "@/public/brand/logo-dimensions.json";

export function Logo({ variant = "navy", width = 160 }: { variant?: "navy" | "white"; width?: number }) {
  const h = Math.round((width * dims.height) / dims.width);
  return (
    <Link href="/" className="logo-link" aria-label="Rekon Workspace, home">
      <Image src={`/brand/rekon-logo-${variant}.png`} alt="Rekon Workspace" width={width} height={h} priority={variant === "navy"} />
    </Link>
  );
}
