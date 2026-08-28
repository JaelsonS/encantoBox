import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function base({ size = 24, className, ...rest }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
    ...rest,
  };
}

/** Encanto Box — custom line icons (brand-owned, not emoji) */

export function IconLeaf(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3c0 0 7 3.2 7 10.2C19 17.2 15.9 20 12 20s-7-2.8-7-6.8C5 6.2 12 3 12 3z" />
      <path d="M12 6.5v12.2" />
      <path d="M8.2 11.2L12 14.2M15.8 11.2L12 14.2" />
    </svg>
  );
}

export function IconHeart(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 20s-7.2-4.4-9.2-8.2C1.2 8.8 2.6 5.8 5.6 5.2c1.8-.4 3.5.4 4.4 1.8C10.9 5.6 12.6 4.8 14.4 5.2c3 .6 4.4 3.6 2.8 6.6C19.2 15.6 12 20 12 20z" />
    </svg>
  );
}

export function IconGift(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect x="3.5" y="10" width="17" height="10.5" rx="0.8" />
      <path d="M3.5 14h17" />
      <path d="M12 10v10.5" />
      <path d="M12 10c-2.2 0-4-1.2-4-2.7S10.2 5 12 6.8C13.8 5 16 5.8 16 7.3S14.2 10 12 10z" />
    </svg>
  );
}

export function IconSparkle(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3.5l1.1 5.4L18.5 10 13.1 11.1 12 16.5l-1.1-5.4L5.5 10l5.4-1.1L12 3.5z" />
      <path d="M18.5 15.5l.5 2.2 2.2.5-2.2.5-.5 2.2-.5-2.2-2.2-.5 2.2-.5.5-2.2z" />
    </svg>
  );
}

export function IconCake(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4.5 20.5h15" />
      <path d="M5.5 20.5V13c0-1.2 2.9-2.2 6.5-2.2s6.5 1 6.5 2.2v7.5" />
      <path d="M5.5 16.2c1.8.9 3.8 1.3 6.5 1.3s4.7-.4 6.5-1.3" />
      <path d="M12 10.8V8.2" />
      <path d="M12 8.2c.6-.8.6-1.6 0-2.4-.6.8-.6 1.6 0 2.4z" />
      <path d="M8.2 11.5V9.8M15.8 11.5V9.8" />
    </svg>
  );
}

export function IconBaby(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="9" r="3.2" />
      <path d="M7.2 20c.6-3.2 2.5-4.8 4.8-4.8S18.2 16.8 18.8 20" />
      <path d="M9.2 9.2c.3.4.8.6 1.3.5M14.8 9.2c-.3.4-.8.6-1.3.5" />
      <path d="M10.8 10.8c.4.4 1 .6 1.2.6s.8-.2 1.2-.6" />
    </svg>
  );
}

export function IconFlower(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="11" r="2" />
      <path d="M12 3.8c1.4 1.6 1.4 3.6 0 5.2-1.4-1.6-1.4-3.6 0-5.2z" />
      <path d="M12 13c1.4 1.6 1.4 3.6 0 5.2-1.4-1.6-1.4-3.6 0-5.2z" />
      <path d="M5.5 7.8c2.1.4 3.5 1.8 3.5 3.8-2.1-.4-3.5-1.8-3.5-3.8z" />
      <path d="M18.5 7.8c-2.1.4-3.5 1.8-3.5 3.8 2.1-.4 3.5-1.8 3.5-3.8z" />
      <path d="M5.5 14.2c2.1-.4 3.5-1.8 3.5-3.8-2.1.4-3.5 1.8-3.5 3.8z" />
      <path d="M18.5 14.2c-2.1-.4-3.5-1.8-3.5-3.8 2.1.4 3.5 1.8 3.5 3.8z" />
      <path d="M12 16.2v4.3" />
    </svg>
  );
}

export function IconTree(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 20.5v-4" />
      <path d="M8.5 16.5h7" />
      <path d="M12 4.5l5.5 6.5H6.5L12 4.5z" />
      <path d="M12 8.2l4.8 5.5H7.2L12 8.2z" />
      <path d="M12 11.5l4 4.5H8l4-4.5z" />
    </svg>
  );
}

export function IconBuilding(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect x="4.5" y="4.5" width="15" height="16" rx="0.6" />
      <path d="M8 8.2h2.2M13.8 8.2H16M8 12h2.2M13.8 12H16M8 15.8h2.2M13.8 15.8H16" />
      <path d="M10.5 20.5v-3.2h3v3.2" />
    </svg>
  );
}

export function IconHandshake(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3.5 12.5l3.2-3.2a2 2 0 012.8 0l1.2 1.2" />
      <path d="M20.5 12.5l-3.2-3.2a2 2 0 00-2.8 0l-.6.6" />
      <path d="M8.5 13.2l2.2 2.2a2.4 2.4 0 003.4 0l3.4-3.4" />
      <path d="M11.2 11.5l1.6 1.6" />
      <path d="M5 9.2L3.5 7.8M19 9.2l1.5-1.4" />
    </svg>
  );
}

export function IconUsers(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="9" cy="8.5" r="2.4" />
      <path d="M3.8 18.5c.5-3 2.4-4.5 5.2-4.5s4.7 1.5 5.2 4.5" />
      <circle cx="16.2" cy="9.2" r="2" />
      <path d="M14.2 14.2c1.8-.4 3.4.2 4.5 2.2.4.8.6 1.5.7 2.1" />
    </svg>
  );
}

export function IconCalendar(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect x="3.5" y="5.5" width="17" height="15" rx="1" />
      <path d="M3.5 10h17" />
      <path d="M8 3.8v3.2M16 3.8v3.2" />
      <path d="M8.2 14h.2M12 14h.2M15.8 14h.2M8.2 17h.2M12 17h.2" />
    </svg>
  );
}

export function IconPen(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M14.2 4.8l5 5-11.2 11.2H3V16L14.2 4.8z" />
      <path d="M12.5 6.5l5 5" />
    </svg>
  );
}

export function IconBox(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 8.2L12 4l8 4.2v8.6L12 21l-8-4.2V8.2z" />
      <path d="M4 8.2l8 4.2 8-4.2" />
      <path d="M12 12.4V21" />
    </svg>
  );
}

export function IconBoxMedium(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect x="4" y="7" width="16" height="12.5" rx="1" />
      <path d="M4 11.5h16" />
      <path d="M12 7v12.5" />
      <path d="M8.5 7V5.2M15.5 7V5.2" />
      <path d="M8.5 5.2c0-1.2 1.5-2 3.5-2s3.5.8 3.5 2" />
    </svg>
  );
}

export function IconCrown(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4.5 17.5h15l-1.2-9.2-3.8 3.5L12 6.5 9.5 11.8 5.7 8.3 4.5 17.5z" />
      <path d="M5.2 17.5h13.6" />
    </svg>
  );
}

export function IconTrophy(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M8.5 5.5h7v5.2c0 2.4-1.6 4.3-3.5 4.3s-3.5-1.9-3.5-4.3V5.5z" />
      <path d="M8.5 7.2H5.8c0 2.2 1.4 3.4 2.7 3.8" />
      <path d="M15.5 7.2h2.7c0 2.2-1.4 3.4-2.7 3.8" />
      <path d="M12 14.9v2.4" />
      <path d="M9 20.2h6v-2.9H9z" />
    </svg>
  );
}

export function IconRecycle(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M7.2 8.2l2-3.5h5.6l2 3.5" />
      <path d="M16.8 8.2l3.2 5.5-2 3.5" />
      <path d="M18 17.2H8.8l-2-3.5" />
      <path d="M9.2 4.7L7.2 8.2" />
      <path d="M20 13.7l-1.2-2" />
      <path d="M6.8 13.7l2 3.5" />
    </svg>
  );
}

export function IconMapPin(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 21s-6.5-5.2-6.5-10.2A6.5 6.5 0 0112 4.3a6.5 6.5 0 016.5 6.5C18.5 15.8 12 21 12 21z" />
      <circle cx="12" cy="10.8" r="2.2" />
    </svg>
  );
}

export function IconCookie(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3.5a8.5 8.5 0 108.2 6.4 3.2 3.2 0 01-4.6-3.5A3.2 3.2 0 0112 3.5z" />
      <circle cx="9.2" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="13.8" cy="9.2" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="12.2" cy="14.2" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="14.8" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="13" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconEye(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M2.5 12s3.2-6.5 9.5-6.5S21.5 12 21.5 12s-3.2 6.5-9.5 6.5S2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

export function IconBook(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M5 5.5c1.8-.8 3.8-.8 5.5 0v13c-1.7-.8-3.7-.8-5.5 0V5.5z" />
      <path d="M19 5.5c-1.8-.8-3.8-.8-5.5 0v13c1.7-.8 3.7-.8 5.5 0V5.5z" />
      <path d="M10.5 5.5v13M13.5 5.5v13" />
    </svg>
  );
}

export function IconWhatsApp(p: IconProps) {
  const { size = 24, className, ...rest } = p;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function IconInstagram(p: IconProps) {
  return (
    <svg {...base({ ...p, strokeWidth: p.strokeWidth ?? 1.5 })}>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const OCCASION_ICONS = {
  aniversario: IconCake,
  romantico: IconHeart,
  nascimento: IconBaby,
  agradecimento: IconHeart,
  "dia-mae": IconFlower,
  "dia-pai": IconTrophy,
  natal: IconTree,
  corporativo: IconBuilding,
  "sem-ocasiao": IconLeaf,
  surpresa: IconSparkle,
} as const;

export const BOX_SIZE_ICONS = {
  pequena: IconBox,
  media: IconBoxMedium,
  grande: IconGift,
  premium: IconCrown,
} as const;

export type OccasionIconId = keyof typeof OCCASION_ICONS;
export type BoxSizeIconId = keyof typeof BOX_SIZE_ICONS;
