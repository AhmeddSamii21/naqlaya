import type { ComponentType, SVGProps } from 'react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/companies'
import {
  ArrowLeftIcon,
  CraneIcon,
  PackageIcon,
  PinIcon,
  StarIcon,
  TruckIcon,
  UsersIcon,
  WarehouseIcon,
  WrenchIcon,
} from './Icons'
import { formatNumber } from '../lib/format'
import type { Company } from '../data/companies'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

const serviceIcons: Record<Service, IconComponent> = {
  'فك وتركيب': WrenchIcon,
  تغليف: PackageIcon,
  ونش: CraneIcon,
  عمالة: UsersIcon,
  تخزين: WarehouseIcon,
}

const avatarTones = ['mint', 'sand', 'sky', 'rose', 'violet', 'lime', 'peach', 'teal']

function monogram(name: string): string {
  const firstWord = name.split(' ')[0] ?? name
  const trimmed = firstWord.replace(/^ال/, '')
  return trimmed.charAt(0) || firstWord.charAt(0)
}

function areasLabel(areas: string[]): string {
  if (areas.length <= 3) return areas.join('، ')
  return `${areas.slice(0, 3).join('، ')} +${areas.length - 3}`
}

export default function CompanyCard({ company }: { company: Company }) {
  const tone = avatarTones[(company.id - 1) % avatarTones.length]

  return (
    <Link
      to={`/companies/${company.id}`}
      className="company-card"
      aria-label={`عرض تفاصيل ${company.name}`}
    >
      <div className="company-card__head">
        <span className={`company-avatar avatar-${tone}`} aria-hidden="true">
          {monogram(company.name)}
        </span>
        <div className="company-title">
          <h3>{company.name}</h3>
          <div className="rating-row">
            <span className="rating-value">
              <StarIcon width={15} height={15} />
              {company.rating.toFixed(1)}
            </span>
            <span className="reviews">({formatNumber(company.reviews)} تقييم)</span>
            <span className="dot" aria-hidden="true" />
            <span className="years">{company.years} سنوات خبرة</span>
          </div>
        </div>
      </div>

      <p className="company-areas">
        <PinIcon width={16} height={16} />
        <span>{areasLabel(company.areas)}</span>
      </p>

      <ul className="service-tags" aria-label="الخدمات">
        {company.services.map((service) => {
          const Icon = serviceIcons[service]
          return (
            <li key={service} className="service-tag">
              <Icon width={14} height={14} />
              {service}
            </li>
          )
        })}
      </ul>

      <div className="company-card__foot">
        <div className="price-block">
          <span>يبدأ من</span>
          <strong>
            {formatNumber(company.priceFrom)} <small>ج.م</small>
          </strong>
        </div>
        <span className="truck-chip">
          <TruckIcon width={16} height={16} />
          شاحنة {company.truckSize}
        </span>
      </div>

      <span className="company-card__cta">
        عرض التفاصيل
        <ArrowLeftIcon width={14} height={14} />
      </span>
    </Link>
  )
}
