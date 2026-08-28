export function LeafMark({
  size = 16,
  className = "",
  color = "#6B8F71",
}: {
  size?: number;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 1 C8 1 14 4 14 10 C14 13 11 15 8 15 C5 15 2 13 2 10 C2 4 8 1 8 1Z"
        stroke={color}
        strokeWidth="0.8"
        fill="none"
      />
      <line x1="8" y1="3" x2="8" y2="14" stroke={color} strokeWidth="0.6" />
      <path d="M5.5 8 L8 10.5 M10.5 8 L8 10.5" stroke={color} strokeWidth="0.5" />
    </svg>
  );
}

export function BrandWordmark({
  className = "",
  size = "md",
  inverted = false,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}) {
  const imgSize =
    size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const text =
    size === "lg"
      ? "text-2xl lg:text-3xl"
      : size === "sm"
        ? "text-base"
        : "text-lg lg:text-xl";

  const main = inverted ? "text-white" : "text-[#2C2218]";
  const accent = inverted ? "text-[#A8C4AD]" : "text-[#6B8F71]";

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/brand/logo.png"
        alt=""
        width={40}
        height={40}
        className={`${imgSize} object-contain rounded-full flex-shrink-0`}
        decoding="async"
      />
      <span
        className={`font-serif ${text} font-medium ${main} tracking-wide leading-none`}
      >
        Encanto <span className={`${accent} italic font-normal`}>Box</span>
      </span>
    </span>
  );
}

export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px bg-[#E8DFD0] flex-1 max-w-24" />
      <LeafMark size={20} color="#C4A882" />
      <div className="h-px bg-[#E8DFD0] flex-1 max-w-24" />
    </div>
  );
}

export function RingDecoration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="160" cy="160" r="150" stroke="currentColor" strokeWidth="1" />
      <circle cx="160" cy="160" r="110" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="160" cy="160" r="70" stroke="currentColor" strokeWidth="0.5" />
      <path
        d="M160 10 L160 310 M10 160 L310 160"
        stroke="currentColor"
        strokeWidth="0.5"
      />
    </svg>
  );
}
