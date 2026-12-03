export const EXTRA_ROOM_FEE = 150
export const CRANE_FEE = 400
export const PACKAGING_FEE = 250
export const ASSEMBLY_FEE = 300
export const FLOOR_FEE_PER_FLOOR = 50

export interface PricingInput {
  basePrice: number
  rooms: number
  crane: boolean
  packaging: boolean
  assembly: boolean
  fromFloor: number
  fromElevator: boolean
  toFloor: number
  toElevator: boolean
}

export interface PriceLine {
  id: string
  label: string
  amount: number
}

export interface PriceBreakdown {
  basePrice: number
  extraRooms: number
  crane: number
  packaging: number
  assembly: number
  floor: number
  total: number
  lines: PriceLine[]
}

function floorFee(floor: number, hasElevator: boolean): number {
  if (hasElevator || !Number.isFinite(floor) || floor <= 0) return 0
  return floor * FLOOR_FEE_PER_FLOOR
}

export function calculatePrice(input: PricingInput): PriceBreakdown {
  const basePrice = input.basePrice
  const extraRooms = Math.max(0, input.rooms - 1) * EXTRA_ROOM_FEE
  const crane = input.crane ? CRANE_FEE : 0
  const packaging = input.packaging ? PACKAGING_FEE : 0
  const assembly = input.assembly ? ASSEMBLY_FEE : 0
  const floor =
    floorFee(input.fromFloor, input.fromElevator) +
    floorFee(input.toFloor, input.toElevator)

  const lines: PriceLine[] = [
    { id: 'base', label: 'السعر الأساسي', amount: basePrice },
  ]

  if (extraRooms > 0) {
    lines.push({
      id: 'rooms',
      label: `غرف إضافية (${input.rooms - 1} × ${EXTRA_ROOM_FEE} ج.م)`,
      amount: extraRooms,
    })
  }

  if (crane > 0) lines.push({ id: 'crane', label: 'خدمة الونش', amount: crane })
  if (packaging > 0) {
    lines.push({ id: 'packaging', label: 'خدمة التغليف', amount: packaging })
  }
  if (assembly > 0) {
    lines.push({
      id: 'assembly',
      label: 'خدمة الفك والتركيب',
      amount: assembly,
    })
  }
  if (floor > 0) {
    lines.push({
      id: 'floor',
      label: 'رسوم الأدوار (بدون مصعد)',
      amount: floor,
    })
  }

  const total = lines.reduce((sum, line) => sum + line.amount, 0)

  return {
    basePrice,
    extraRooms,
    crane,
    packaging,
    assembly,
    floor,
    total,
    lines,
  }
}
