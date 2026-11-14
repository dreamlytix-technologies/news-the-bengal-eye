import Link from "next/link";

export default function SectionHeading({
  title,
  color = "#C41E3A",
  href,
  linkLabel,
  rule = false,
}: {
  title: string;
  color?: string;
  href?: string;
  linkLabel?: string;
  rule?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-1 h-6 rounded-full" style={{ background: color }} />
      <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
        {title}
      </h2>
      {rule && <div className="flex-1 border-b border-gray-200 ml-2" />}
      {href && linkLabel && (
        <Link href={href} className={`${rule ? "" : "ml-auto "}text-sm font-medium hover:underline`} style={{ color }}>
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
