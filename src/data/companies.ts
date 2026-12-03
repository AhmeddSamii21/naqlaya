export type Service = 'فك وتركيب' | 'تغليف' | 'ونش' | 'عمالة' | 'تخزين'

export type TruckSize = 'صغيرة' | 'متوسطة' | 'كبيرة'

export interface Company {
  id: number
  name: string
  areas: string[]
  rating: number
  reviews: number
  priceFrom: number
  services: Service[]
  truckSize: TruckSize
  years: number
}

export const ALL_AREAS = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'القليوبية',
  'البحيرة',
  'الفيوم',
  'مدينة نصر',
  'مصر الجديدة',
  'المعادي',
  'المهندسين',
  'الدقي',
  '6 أكتوبر',
  'الشيخ زايد',
  'سموحة',
  'سيدي جابر',
] as const

export const FILTER_SERVICES: Service[] = ['ونش', 'تغليف', 'فك وتركيب']

export const TRUCK_SIZES: TruckSize[] = ['صغيرة', 'متوسطة', 'كبيرة']

export const companies: Company[] = [
  {
    id: 1,
    name: 'النيل للنقل الثقيل',
    areas: ['القاهرة', 'الجيزة', 'القليوبية'],
    rating: 4.8,
    reviews: 342,
    priceFrom: 850,
    services: ['فك وتركيب', 'تغليف', 'ونش', 'عمالة'],
    truckSize: 'كبيرة',
    years: 12,
  },
  {
    id: 2,
    name: 'الأمانة لنقل الأثاث',
    areas: ['القاهرة', 'الجيزة', '6 أكتوبر', 'الشيخ زايد'],
    rating: 4.7,
    reviews: 218,
    priceFrom: 1200,
    services: ['فك وتركيب', 'تغليف', 'تخزين', 'عمالة'],
    truckSize: 'متوسطة',
    years: 8,
  },
  {
    id: 3,
    name: 'صقر النقل',
    areas: ['الإسكندرية', 'البحيرة', 'سموحة'],
    rating: 4.5,
    reviews: 176,
    priceFrom: 750,
    services: ['فك وتركيب', 'ونش', 'عمالة'],
    truckSize: 'كبيرة',
    years: 10,
  },
  {
    id: 4,
    name: 'بيتك الجديد',
    areas: ['الجيزة', '6 أكتوبر', 'الشيخ زايد', 'القاهرة'],
    rating: 4.9,
    reviews: 512,
    priceFrom: 1500,
    services: ['فك وتركيب', 'تغليف', 'تخزين'],
    truckSize: 'كبيرة',
    years: 15,
  },
  {
    id: 5,
    name: 'نقل سريع',
    areas: ['القاهرة', 'مدينة نصر', 'مصر الجديدة', 'المعادي'],
    rating: 4.3,
    reviews: 98,
    priceFrom: 600,
    services: ['تغليف', 'عمالة'],
    truckSize: 'صغيرة',
    years: 5,
  },
  {
    id: 6,
    name: 'الرواد لنقل الأثاث',
    areas: ['الإسكندرية', 'سيدي جابر', 'سموحة', 'القاهرة'],
    rating: 4.6,
    reviews: 264,
    priceFrom: 1100,
    services: ['فك وتركيب', 'تغليف', 'ونش', 'تخزين'],
    truckSize: 'متوسطة',
    years: 9,
  },
  {
    id: 7,
    name: 'أوكازيون موف',
    areas: ['القاهرة', 'الجيزة', 'الإسكندرية'],
    rating: 4.2,
    reviews: 87,
    priceFrom: 500,
    services: ['تغليف', 'عمالة'],
    truckSize: 'صغيرة',
    years: 3,
  },
  {
    id: 8,
    name: 'الصفوة للنقل والتخزين',
    areas: ['الجيزة', 'القاهرة', 'الفيوم', 'الدقي', 'المهندسين'],
    rating: 4.4,
    reviews: 143,
    priceFrom: 950,
    services: ['فك وتركيب', 'تغليف', 'تخزين', 'ونش'],
    truckSize: 'كبيرة',
    years: 11,
  },
]
