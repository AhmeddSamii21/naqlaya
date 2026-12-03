import { useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import CompanyCard from '../components/CompanyCard'
import EmptyState from '../components/EmptyState'
import HeroArt from '../components/HeroArt'
import {
  CalendarIcon,
  CheckIcon,
  ElevatorIcon,
  PinIcon,
  RoomsIcon,
  RouteIcon,
  SearchIcon,
  ShieldIcon,
  SparkIcon,
  StairsIcon,
  TruckIcon,
} from '../components/Icons'
import { ALL_AREAS, companies } from '../data/companies'
import { formatDate, formatNumber } from '../lib/format'

type ElevatorValue = 'yes' | 'no'

interface SearchForm {
  from: string
  to: string
  date: string
  rooms: string
  floor: string
  elevator: ElevatorValue
}

const initialForm: SearchForm = {
  from: '',
  to: '',
  date: '',
  rooms: '3',
  floor: '',
  elevator: 'yes',
}

const roomLabels: Record<string, string> = {
  '1': 'غرفة واحدة',
  '2': 'غرفتان',
  '3': '3 غرف',
  '4': '4 غرف',
  '5': '5 غرف',
}

export default function Home() {
  const [form, setForm] = useState<SearchForm>(initialForm)
  const [applied, setApplied] = useState<SearchForm | null>(null)
  const resultsRef = useRef<HTMLElement | null>(null)

  const today = new Date().toISOString().slice(0, 10)

  const averageRating = (
    companies.reduce((total, company) => total + company.rating, 0) / companies.length
  ).toFixed(1)

  const filtered = useMemo(() => {
    if (!applied) return companies
    return companies.filter((company) => {
      const servesFrom = !applied.from || company.areas.includes(applied.from)
      const servesTo = !applied.to || company.areas.includes(applied.to)
      return servesFrom && servesTo
    })
  }, [applied])

  function update<K extends keyof SearchForm>(key: K, value: SearchForm[K]) {
    setForm((previous) => ({ ...previous, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setApplied({ ...form })
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  function handleReset() {
    setForm(initialForm)
    setApplied(null)
  }

  const floorLabel =
    applied && applied.floor !== ''
      ? applied.floor === '0'
        ? 'الدور الأرضي'
        : `الطابق ${applied.floor}`
      : ''

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <SparkIcon width={16} height={16} />
              نقل أثاث أسهل وأكثر أمانًا
            </span>
            <h1>نقلاية</h1>
            <p className="hero-subtitle">
              قارن بين أفضل شركات نقل الأثاث في مصر، واختر الخدمة والسعر المناسبين
              لنقلة آمنة من الباب إلى الباب.
            </p>
            <ul className="hero-points">
              <li>
                <CheckIcon width={15} height={15} />
                شركات موثوقة ومُقيّمة من العملاء
              </li>
              <li>
                <CheckIcon width={15} height={15} />
                أسعار واضحة من البداية
              </li>
              <li>
                <CheckIcon width={15} height={15} />
                تغطية للقاهرة والجيزة والإسكندرية
              </li>
            </ul>
            <div className="hero-stats">
              <div>
                <strong>{formatNumber(companies.length)}</strong>
                <span>شركات نقل</span>
              </div>
              <div>
                <strong>{formatNumber(ALL_AREAS.length)}</strong>
                <span>منطقة تغطية</span>
              </div>
              <div>
                <strong>{averageRating}</strong>
                <span>متوسط التقييم</span>
              </div>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className="container search-shell">
        <form className="search-card" onSubmit={handleSubmit} aria-label="بحث عن شركة نقل">
          <div className="search-card__head">
            <div className="search-card__title">
              <span className="search-card__icon">
                <SearchIcon width={21} height={21} />
              </span>
              <div>
                <h2>ابحث عن نقلة</h2>
                <p>حدد تفاصيل النقل وسنعرض لك الشركات التي تخدم منطقتك.</p>
              </div>
            </div>
            <span className="search-card__note">
              <ShieldIcon width={15} height={15} />
              بدون رسوم بحث
            </span>
          </div>

          <div className="search-fields">
            <label className="field" htmlFor="from-area">
              <span className="field-label">
                <PinIcon width={15} height={15} />
                من منطقة
              </span>
              <select
                id="from-area"
                value={form.from}
                onChange={(event) => update('from', event.target.value)}
              >
                <option value="">كل المناطق</option>
                {ALL_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </label>

            <label className="field" htmlFor="to-area">
              <span className="field-label">
                <RouteIcon width={15} height={15} />
                إلى منطقة
              </span>
              <select
                id="to-area"
                value={form.to}
                onChange={(event) => update('to', event.target.value)}
              >
                <option value="">كل المناطق</option>
                {ALL_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </label>

            <label className="field" htmlFor="moving-date">
              <span className="field-label">
                <CalendarIcon width={15} height={15} />
                تاريخ النقل
              </span>
              <input
                id="moving-date"
                type="date"
                min={today}
                value={form.date}
                onChange={(event) => update('date', event.target.value)}
              />
            </label>

            <label className="field" htmlFor="rooms-count">
              <span className="field-label">
                <RoomsIcon width={15} height={15} />
                عدد الغرف
              </span>
              <select
                id="rooms-count"
                value={form.rooms}
                onChange={(event) => update('rooms', event.target.value)}
              >
                {Object.entries(roomLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <label className="field" htmlFor="floor-number">
              <span className="field-label">
                <StairsIcon width={15} height={15} />
                الطابق
              </span>
              <input
                id="floor-number"
                type="number"
                min={0}
                max={60}
                inputMode="numeric"
                placeholder="مثال: 3"
                value={form.floor}
                onChange={(event) => update('floor', event.target.value)}
              />
            </label>

            <div className="field" role="group" aria-labelledby="elevator-label">
              <span className="field-label" id="elevator-label">
                <ElevatorIcon width={15} height={15} />
                يوجد مصعد؟
              </span>
              <div className="segmented">
                <label className={form.elevator === 'yes' ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="elevator"
                    value="yes"
                    checked={form.elevator === 'yes'}
                    onChange={() => update('elevator', 'yes')}
                  />
                  يوجد
                </label>
                <label className={form.elevator === 'no' ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="elevator"
                    value="no"
                    checked={form.elevator === 'no'}
                    onChange={() => update('elevator', 'no')}
                  />
                  لا يوجد
                </label>
              </div>
            </div>
          </div>

          <div className="search-actions">
            <p className="search-hint">
              <CheckIcon width={15} height={15} />
              نعرض الشركات التي تخدم منطقتي النقل معًا
            </p>
            <div className="search-buttons">
              <button type="button" className="btn btn-ghost" onClick={handleReset}>
                إعادة ضبط
              </button>
              <button type="submit" className="btn btn-primary">
                <SearchIcon width={18} height={18} />
                ابحث عن شركات
              </button>
            </div>
          </div>
        </form>
      </div>

      <section className="section results-section" ref={resultsRef}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">
                <TruckIcon width={16} height={16} />
                شركاء النقل
              </span>
              <h2>{applied ? 'نتائج البحث' : 'شركات نقل موثوقة'}</h2>
              <p>
                {applied
                  ? `وجدنا ${formatNumber(filtered.length)} شركة تطابق تفاصيل نقلتك.`
                  : 'تصفح الشركات المتاحة، وقارن بين الخدمات والأسعار قبل أن تختار.'}
              </p>
            </div>
            <span className="count-pill">{formatNumber(filtered.length)} شركة</span>
          </div>

          {applied && (
            <div className="search-summary">
              <span className="summary-chip">
                <RouteIcon width={15} height={15} />
                {applied.from ? `من ${applied.from}` : 'من أي منطقة'}
                {applied.to ? ` إلى ${applied.to}` : ''}
              </span>
              {applied.date && (
                <span className="summary-chip">
                  <CalendarIcon width={15} height={15} />
                  {formatDate(applied.date)}
                </span>
              )}
              <span className="summary-chip">
                <RoomsIcon width={15} height={15} />
                {roomLabels[applied.rooms]}
              </span>
              {floorLabel && (
                <span className="summary-chip">
                  <StairsIcon width={15} height={15} />
                  {floorLabel}
                </span>
              )}
              <span className="summary-chip">
                <ElevatorIcon width={15} height={15} />
                {applied.elevator === 'yes' ? 'يوجد مصعد' : 'بدون مصعد'}
              </span>
              <button type="button" className="summary-reset" onClick={handleReset}>
                مسح البحث
              </button>
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="company-grid">
              {filtered.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="لا توجد شركات مطابقة"
              message="لم نجد شركة تخدم منطقتي النقل المحددتين. جرّب تغيير المنطقة أو مسح البحث لعرض جميع الشركات."
              actionLabel="مسح البحث"
              onAction={handleReset}
            />
          )}
        </div>
      </section>
    </>
  )
}
