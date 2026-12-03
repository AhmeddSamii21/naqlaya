import { useEffect, useRef, useState } from 'react'
import type { ComponentType, SVGProps } from 'react'
import { Link, useParams } from 'react-router-dom'
import BookingPanel from '../components/BookingPanel'
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  CraneIcon,
  PackageIcon,
  PhoneIcon,
  PinIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
  UsersIcon,
  WarehouseIcon,
  WrenchIcon,
} from '../components/Icons'
import { companies, type Service } from '../data/companies'
import { formatNumber } from '../lib/format'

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

export default function CompanyDetail() {
  const { id } = useParams()
  const company = companies.find((item) => String(item.id) === id)
  const [showBooking, setShowBooking] = useState(false)
  const [booked, setBooked] = useState(false)
  const bookingRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!showBooking) return
    const frame = requestAnimationFrame(() => {
      bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [showBooking])

  if (!company) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>الشركة غير موجودة</h1>
            <p>لم نجد الشركة التي تبحث عنها. ربما تم تغيير الرابط أو حُذفت الشركة.</p>
            <Link to="/companies" className="btn btn-outline">
              العودة إلى الشركات
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const tone = avatarTones[(company.id - 1) % avatarTones.length]

  function startBooking() {
    if (showBooking) {
      document
        .getElementById('booking')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    setShowBooking(true)
  }

  return (
    <>
      <div className="container breadcrumb">
        <Link to="/companies" className="breadcrumb__back">
          <ArrowRightIcon width={14} height={14} />
          كل الشركات
        </Link>
        <span className="breadcrumb__sep" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{company.name}</span>
      </div>

      <section className="detail-hero">
        <div className="container detail-hero__inner">
          <div className="detail-identity">
            <span
              className={`company-avatar detail-avatar avatar-${tone}`}
              aria-hidden="true"
            >
              {monogram(company.name)}
            </span>
            <div>
              <span className="section-kicker">
                <ShieldIcon width={15} height={15} />
                شركة موثوقة
              </span>
              <h1>{company.name}</h1>
              <div className="detail-rating">
                <span className="rating-value">
                  <StarIcon width={16} height={16} />
                  {company.rating.toFixed(1)}
                </span>
                <span>({formatNumber(company.reviews)} تقييم)</span>
                <span className="dot" aria-hidden="true" />
                <span>{company.years} سنوات خبرة</span>
              </div>
              <p className="detail-areas">
                <PinIcon width={16} height={16} />
                تغطي: {company.areas.join('، ')}
              </p>
            </div>
          </div>

          <div className="detail-hero__aside">
            <span>يبدأ من</span>
            <strong>
              {formatNumber(company.priceFrom)} <small>ج.م</small>
            </strong>
            <button
              type="button"
              className="btn btn-accent btn-lg"
              onClick={startBooking}
            >
              <CalendarIcon width={18} height={18} />
              احجز مع هذه الشركة
            </button>
          </div>
        </div>
      </section>

      <section className="section detail-section">
        <div className="container detail-grid">
          <div className="detail-main">
            <article className="detail-card">
              <h2>عن الشركة</h2>
              <p className="detail-description">{company.description}</p>

              <div className="detail-stats">
                <div className="detail-stat">
                  <span className="detail-stat__icon">
                    <UsersIcon width={19} height={19} />
                  </span>
                  <strong>{company.years} سنة</strong>
                  <span>خبرة في النقل</span>
                </div>
                <div className="detail-stat">
                  <span className="detail-stat__icon">
                    <TruckIcon width={19} height={19} />
                  </span>
                  <strong>شاحنة {company.truckSize}</strong>
                  <span>حجم الأسطول</span>
                </div>
                <div className="detail-stat">
                  <span className="detail-stat__icon">
                    <PinIcon width={19} height={19} />
                  </span>
                  <strong>{company.areas.length} مناطق</strong>
                  <span>تغطية الخدمة</span>
                </div>
                <div className="detail-stat">
                  <span className="detail-stat__icon">
                    <StarIcon width={19} height={19} />
                  </span>
                  <strong>{company.rating.toFixed(1)} / 5</strong>
                  <span>تقييم العملاء</span>
                </div>
              </div>
            </article>

            <article className="detail-card">
              <h2>الخدمات المتاحة</h2>
              <ul className="service-tags service-tags--large" aria-label="خدمات الشركة">
                {company.services.map((service) => {
                  const Icon = serviceIcons[service]
                  return (
                    <li key={service} className="service-tag">
                      <Icon width={15} height={15} />
                      {service}
                    </li>
                  )
                })}
              </ul>
            </article>

            <article className="detail-card">
              <h2>معلومات التواصل والمواعيد</h2>
              <div className="contact-grid">
                <a
                  className="contact-item contact-item--link"
                  href={`tel:${company.phone}`}
                >
                  <span className="contact-item__icon">
                    <PhoneIcon width={19} height={19} />
                  </span>
                  <span>
                    <small>الهاتف</small>
                    <strong dir="ltr">{company.phone}</strong>
                  </span>
                </a>
                <div className="contact-item">
                  <span className="contact-item__icon">
                    <ClockIcon width={19} height={19} />
                  </span>
                  <span>
                    <small>مواعيد العمل</small>
                    <strong>{company.workingHours}</strong>
                  </span>
                </div>
                <div className="contact-item contact-item--wide">
                  <span className="contact-item__icon">
                    <PinIcon width={19} height={19} />
                  </span>
                  <span>
                    <small>المناطق التي تغطيها الشركة</small>
                    <strong>{company.areas.join('، ')}</strong>
                  </span>
                </div>
              </div>
            </article>

            <article className="detail-card">
              <div className="detail-card__head">
                <h2>آراء العملاء</h2>
                <span className="count-pill">3 نماذج</span>
              </div>
              <div className="review-list">
                {company.sampleReviews.map((review) => (
                  <div className="review-card" key={review.name}>
                    <div className="review-card__head">
                      <span className="review-avatar" aria-hidden="true">
                        {review.name.charAt(0)}
                      </span>
                      <div className="review-meta">
                        <strong>{review.name}</strong>
                        <span>{review.date}</span>
                      </div>
                      <span
                        className="review-stars"
                        aria-label={`${review.rating} من 5`}
                      >
                        {Array.from({ length: 5 }, (_, index) => (
                          <StarIcon
                            key={index}
                            width={13}
                            height={13}
                            className={index < review.rating ? 'is-on' : ''}
                          />
                        ))}
                      </span>
                    </div>
                    <p>{review.text}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <aside className="detail-aside">
            <div className="detail-summary detail-sticky">
              <span className="summary-label">ملخص سريع</span>
              <div className="detail-summary__price">
                <span>يبدأ من</span>
                <strong>
                  {formatNumber(company.priceFrom)} <small>ج.م</small>
                </strong>
              </div>
              <ul className="summary-list">
                <li>
                  <StarIcon width={16} height={16} />
                  تقييم {company.rating.toFixed(1)} من{' '}
                  {formatNumber(company.reviews)} تقييم
                </li>
                <li>
                  <TruckIcon width={16} height={16} />
                  شاحنة {company.truckSize}
                </li>
                <li>
                  <UsersIcon width={16} height={16} />
                  {company.years} سنوات خبرة
                </li>
                <li>
                  <PinIcon width={16} height={16} />
                  {company.areas.length} مناطق خدمة
                </li>
              </ul>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={startBooking}
              >
                احجز مع هذه الشركة
              </button>
              <p className="summary-note">
                السعر التقديري يُحسب حسب عدد الغرف والخدمات والأدوار.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {showBooking && (
        <section
          id="booking"
          ref={bookingRef}
          className="booking-section"
          aria-label={booked ? 'تأكيد الحجز' : undefined}
          aria-labelledby={booked ? undefined : 'booking-heading'}
        >
          <div className="container">
            {!booked && (
              <div className="booking-head">
                <span className="section-kicker">
                  <CalendarIcon width={16} height={16} />
                  احجز نقلتك
                </span>
                <h2 id="booking-heading">احجز مع {company.name}</h2>
                <p>
                  حدد تفاصيل النقلة، وسيتحدّث السعر التقديري تلقائيًا قبل
                  التأكيد.
                </p>
              </div>
            )}
            <BookingPanel company={company} onSuccess={() => setBooked(true)} />
          </div>
        </section>
      )}
    </>
  )
}
