import { useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import CompanyCard from '../components/CompanyCard'
import EmptyState from '../components/EmptyState'
import {
  CloseIcon,
  PinIcon,
  SlidersIcon,
  TruckIcon,
} from '../components/Icons'
import {
  ALL_AREAS,
  FILTER_SERVICES,
  TRUCK_SIZES,
  companies,
  type Service,
  type TruckSize,
} from '../data/companies'
import { formatNumber } from '../lib/format'

type ServiceFilter = Service | 'all'
type TruckFilter = TruckSize | 'all'

const PRICE_MIN = 500
const PRICE_MAX = 2000

export default function Companies() {
  const [area, setArea] = useState('')
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX)
  const [service, setService] = useState<ServiceFilter>('all')
  const [truck, setTruck] = useState<TruckFilter>('all')

  const hasFilters =
    area !== '' || maxPrice < PRICE_MAX || service !== 'all' || truck !== 'all'

  const filtered = useMemo(
    () =>
      companies.filter((company) => {
        const matchesArea = !area || company.areas.includes(area)
        const matchesPrice = company.priceFrom <= maxPrice
        const matchesService =
          service === 'all' || company.services.includes(service)
        const matchesTruck = truck === 'all' || company.truckSize === truck
        return matchesArea && matchesPrice && matchesService && matchesTruck
      }),
    [area, maxPrice, service, truck],
  )

  function resetFilters() {
    setArea('')
    setMaxPrice(PRICE_MAX)
    setService('all')
    setTruck('all')
  }

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div>
            <span className="section-kicker">
              <TruckIcon width={16} height={16} />
              دليل الشركات
            </span>
            <h1>الشركات</h1>
            <p>
              استعرض شركات نقل الأثاث المتاحة في مصر، وفلتر النتائج حسب المنطقة
              والسعر والخدمة وحجم الشاحنة.
            </p>
          </div>
          <div className="page-hero__stats">
            <div>
              <strong>{formatNumber(companies.length)}</strong>
              <span>شركة نقل</span>
            </div>
            <div>
              <strong>{formatNumber(ALL_AREAS.length)}</strong>
              <span>منطقة تغطية</span>
            </div>
            <div>
              <strong>5</strong>
              <span>خدمات متاحة</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section companies-section">
        <div className="container">
          <div className="filters-panel" aria-label="تصفية الشركات">
            <div className="filters-top">
              <div className="filters-title">
                <span className="filters-title__icon">
                  <SlidersIcon width={20} height={20} />
                </span>
                <div>
                  <h2>فلترة النتائج</h2>
                  <p>ضيّق الخيارات للوصول إلى الشركة الأنسب لنقلتك.</p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={resetFilters}
                disabled={!hasFilters}
              >
                <CloseIcon width={15} height={15} />
                مسح الفلاتر
              </button>
            </div>

            <div className="filters-grid">
              <label className="field" htmlFor="filter-area">
                <span className="field-label">
                  <PinIcon width={15} height={15} />
                  المدينة / المنطقة
                </span>
                <select
                  id="filter-area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                >
                  <option value="">كل المناطق</option>
                  {ALL_AREAS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <div className="field price-field">
                <div className="field-label-row">
                  <span className="field-label">أقصى سعر</span>
                  <span className="price-value">{formatNumber(maxPrice)} ج.م</span>
                </div>
                <input
                  type="range"
                  min={PRICE_MIN}
                  max={PRICE_MAX}
                  step={50}
                  value={maxPrice}
                  aria-label="أقصى سعر"
                  style={
                    {
                      '--fill': `${
                        ((maxPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
                      }%`,
                    } as CSSProperties
                  }
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                />
                <div className="range-scale" aria-hidden="true">
                  <span>{formatNumber(PRICE_MIN)}</span>
                  <span>{formatNumber(PRICE_MAX)}+</span>
                </div>
              </div>

              <fieldset className="field filter-group">
                <legend className="field-label">الخدمة</legend>
                <div className="chip-row">
                  <button
                    type="button"
                    className={`chip${service === 'all' ? ' is-active' : ''}`}
                    aria-pressed={service === 'all'}
                    onClick={() => setService('all')}
                  >
                    الكل
                  </button>
                  {FILTER_SERVICES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`chip${service === option ? ' is-active' : ''}`}
                      aria-pressed={service === option}
                      onClick={() => setService(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="field filter-group">
                <legend className="field-label">حجم الشاحنة</legend>
                <div className="chip-row">
                  <button
                    type="button"
                    className={`chip${truck === 'all' ? ' is-active' : ''}`}
                    aria-pressed={truck === 'all'}
                    onClick={() => setTruck('all')}
                  >
                    <TruckIcon width={14} height={14} />
                    الكل
                  </button>
                  {TRUCK_SIZES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`chip${truck === option ? ' is-active' : ''}`}
                      aria-pressed={truck === option}
                      onClick={() => setTruck(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          <div className="results-bar">
            <p>
              <strong>{formatNumber(filtered.length)}</strong> شركة متاحة
            </p>
            <span>الأسعار تبدأ من وتختلف حسب حجم النقلة</span>
          </div>

          {filtered.length > 0 ? (
            <div className="company-grid">
              {filtered.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="لا توجد شركات مطابقة"
              message="لا توجد شركة تطابق الفلاتر المحددة. جرّب رفع الحد الأقصى للسعر أو تغيير المنطقة والخدمة."
              actionLabel="مسح الفلاتر"
              onAction={resetFilters}
            />
          )}
        </div>
      </section>
    </>
  )
}
