import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function base(props: IconProps) {
  return {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
    ...props,
  }
}

export function TruckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M2.5 6.5h10.8a1 1 0 0 1 1 1v9.2H2.5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1Z" />
      <path d="M14.3 9.2h3.4a2 2 0 0 1 1.7 1l1.7 2.7a2 2 0 0 1 .4 1.2v2.6h-7.2" />
      <circle cx="6.6" cy="18.2" r="1.8" />
      <circle cx="17.1" cy="18.2" r="1.8" />
      <path d="M8.4 18.2h6.9M2.5 16h1.8M20.5 16h1" />
    </svg>
  )
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: 'currentColor', stroke: 'none' })}>
      <path d="M12 2.6l2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17.2l-5.72 3.01 1.09-6.37L2.74 9.33l6.4-.93L12 2.6Z" />
    </svg>
  )
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="9.8" r="2.6" />
    </svg>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="10.8" cy="10.8" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="5" width="17.6" height="16" rx="2.4" />
      <path d="M7.5 2.8v4.4M16.5 2.8v4.4M3.2 9.8h17.6" />
      <path d="M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17.2h.01M12 17.2h.01" />
    </svg>
  )
}

export function RoomsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.2 20.5V6.6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v13.9" />
      <path d="M16.2 10.2h2.4a2 2 0 0 1 2 2v8.3M2.2 20.5h19.6" />
      <path d="M7.4 9h3.2M7.4 12.4h3.2M7.4 15.8h3.2" />
    </svg>
  )
}

export function StairsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 20.5h4.3v-4.2h4.3v-4.2h4.3V7.9H20V3.5" />
      <path d="M3 20.5h18" />
    </svg>
  )
}

export function ElevatorIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4.5" y="2.8" width="15" height="18.4" rx="2" />
      <path d="M12 2.8v18.4M8.3 9.8l1.6-1.7 1.6 1.7M14.1 14.2l1.6 1.7 1.6-1.7" />
    </svg>
  )
}

export function WrenchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14.8 6.2a4.2 4.2 0 0 0 5.5 5.5l-8.7 8.7a2.3 2.3 0 0 1-3.3 0l-2.2-2.2a2.3 2.3 0 0 1 0-3.3l8.7-8.7Z" />
      <path d="m5.1 15.3 3.6 3.6" />
    </svg>
  )
}

export function PackageIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 2.8 8.5 4.4v9.6L12 21.2l-8.5-4.4V7.2L12 2.8Z" />
      <path d="m3.7 7.4 8.3 4.4 8.3-4.4M12 11.8v9.2M7.8 5.1l8.4 4.4v4.1" />
    </svg>
  )
}

export function CraneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.2 21h9.2M8.8 21V6.3a2 2 0 0 1 2-2h8.4" />
      <path d="M8.8 6.3 4.6 10.1M19.2 4.3v5.2" />
      <path d="M16.4 9.5h5.6l-2.8 4-2.8-4Z" />
      <path d="M19.2 13.5v2.6" />
      <circle cx="19.2" cy="18.3" r="2.1" />
    </svg>
  )
}

export function WarehouseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 21V8.4L12 3l9 5.4V21" />
      <path d="M3 21h18M7.2 21v-7.4h9.6V21" />
      <path d="M7.2 17h9.6M10 13.6v7.4" />
    </svg>
  )
}

export function UsersIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20.2c0-3.4 2.8-5.8 6.2-5.8s6.2 2.4 6.2 5.8" />
      <path d="M16.2 5.1a3.4 3.4 0 0 1 0 6.6M18.2 14.9c1.9.7 3.2 2.3 3.2 4.6" />
    </svg>
  )
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 12H4.5M10.5 6l-6 6 6 6" />
    </svg>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15.5M13.5 6l6 6-6 6" />
    </svg>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.4 3.4h2.7l1.4 4.1-2 1.3a12.2 12.2 0 0 0 6.7 6.7l1.3-2 4.1 1.4v2.7a2.3 2.3 0 0 1-2.5 2.3A16.6 16.6 0 0 1 4.1 5.9a2.3 2.3 0 0 1 2.3-2.5Z" />
    </svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
    </svg>
  )
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.8 4.5 5.8v6.1c0 4.5 3.1 7.7 7.5 9.3 4.4-1.6 7.5-4.8 7.5-9.3V5.8L12 2.8Z" />
      <path d="m8.7 11.8 2.2 2.2 4.4-4.4" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m4.5 12.5 4.8 4.8L19.5 7" />
    </svg>
  )
}

export function SlidersIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="15" cy="17" r="2" />
    </svg>
  )
}

export function RouteIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="5.5" r="2.5" />
      <path d="M8 18.5h5.5a4.5 4.5 0 0 0 0-9h-3a4.5 4.5 0 0 1 0-9" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.8V12l3.4 2" />
    </svg>
  )
}

export function SparkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v3.4M12 17.6V21M3 12h3.4M17.6 12H21M5.6 5.6l2.4 2.4M16 16l2.4 2.4M18.4 5.6 16 8M8 16l-2.4 2.4" />
    </svg>
  )
}
