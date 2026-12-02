import { isProd } from "@/content/site";

export type AssetKind = "photo" | "map" | "qr" | "video" | "post" | "quote";

/** Labelled box for media the client has not supplied yet. Renders nothing in production. */
export function AssetSlot({
  kind, label, className, style,
}: { kind: AssetKind; label: string; className?: string; style?: React.CSSProperties }) {
  if (isProd) return null;
  return (
    <div className={`asset-slot ${className ?? ""}`} style={style} data-asset-slot={kind}>
      <b>{kind.toUpperCase()}</b>
      <span>{label}</span>
    </div>
  );
}
