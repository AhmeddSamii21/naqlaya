import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  PinIcon,
  RoomsIcon,
  SparkIcon,
  TruckIcon,
} from '../components/Icons'
import {
  cancelBooking,
  loadBookings,
  type Booking,
} from '../lib/bookings'
import { formatDate, formatNumber } from '../lib/format'

function floorLabel(floor: number): string {
  return floor === 0 ? 'الدور الأرضي' : `الدور ${floor}`
}

function elevatorLabel(hasElevator: boolean): string {
  return hasElevator ? 'يوجد مصعد' : 'بدون مصعد'
}

export default function MyBookings() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings())
  const [pending, setPending] = useState<Booking | null>(null)
  const [cancelError, setCancelError] = useState('')

  function closeModal() {
    setPending(null)
    setCancelError('')
  }

  function confirmCancel() {
    if (!pending) return

    if (!cancelBooking(pending.reference)) {
      setCancelError('تعذّر إلغاء الحجز على هذا المتصفح. يرجى المحاولة مرة أخرى.')
      return
    }

    setBookings((current) =>
      current.filter((booking) => booking.reference !== pending.reference),
    )
    closeModal()
  }

  const newestFirst = [...bookings].reverse()

  return (
    <>
      <section className="page-hero my-bookings-hero">
        <div className="container page-hero__inner">
          <div>
            <span className="section-kicker">
              <CalendarIcon width={16} height={16} />
              إدارة الحجوزات
            </span>
            <h1>حجوزاتي</h1>
            <p>
              كل الحجوزات المحفوظة على هذا المتصفح في مكان واحد. راجع تفاصيل
              النقلة أو ألغِ الحجز في أي وقت.
            </p>
          </div>
          <div className="my-bookings-count" aria-live="polite">
            <strong>{formatNumber(bookings.length)}</strong>
            <span>إجمالي الحجوزات</span>
          </div>
        </div>
      </section>

      <section className="section my-bookings-section">
        <div className="container">
          {bookings.length === 0 ? (
            <EmptyState
              icon={<CalendarIcon width={30} height={30} />}
              title="مفيش حجوزات لحد الآن"
              message="لسه ما حجزتش أي نقلة. ابدأ من الرئيسية واختار الشركة المناسبة ليك."
              actionLabel="العودة للرئيسية"
              onAction={() => navigate('/')}
            />
          ) : (
            <>
              <div className="section-head">
                <div>
                  <span className="section-kicker">
                    <TruckIcon width={16} height={16} />
                    الحجوزات المحفوظة
                  </span>
                  <h2>تفاصيل حجوزاتك</h2>
                  <p>
                    اضغط على إلغاء الحجز لو حابب تحذف حجز من القائمة. هيظهر لك
                    تأكيد قبل الحذف.
                  </p>
                </div>
                <span className="count-pill">
                  {formatNumber(bookings.length)} حجز
                </span>
              </div>

              <div className="booking-list">
                {newestFirst.map((booking) => (
                  <article className="booking-item" key={booking.reference}>
                    <div className="booking-item__head">
                      <div className="booking-item__identity">
                        <span className="booking-item__icon">
                          <TruckIcon width={22} height={22} />
                        </span>
                        <div>
                          <span className="booking-reference" dir="ltr">
                            {booking.reference}
                          </span>
                          <h3>{booking.companyName}</h3>
                        </div>
                      </div>
                      <span className="booking-status">حجز محفوظ</span>
                    </div>

                    <dl className="booking-meta">
                      <div>
                        <dt>
                          <CalendarIcon width={14} height={14} />
                          التاريخ
                        </dt>
                        <dd>{formatDate(booking.movingDate)}</dd>
                      </div>
                      <div>
                        <dt>
                          <ClockIcon width={14} height={14} />
                          الفترة الزمنية
                        </dt>
                        <dd>{booking.timeSlot}</dd>
                      </div>
                      <div>
                        <dt>
                          <RoomsIcon width={14} height={14} />
                          عدد الغرف
                        </dt>
                        <dd>{booking.rooms} غرف</dd>
                      </div>
                      <div>
                        <dt>
                          <SparkIcon width={14} height={14} />
                          الخدمات
                        </dt>
                        <dd>
                          {booking.services.length > 0 ? (
                            <ul className="booking-services">
                              {booking.services.map((service) => (
                                <li key={service}>
                                  <CheckIcon width={12} height={12} />
                                  {service}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <span className="booking-services__empty">
                              بدون خدمات إضافية
                            </span>
                          )}
                        </dd>
                      </div>
                    </dl>

                    <div className="booking-route">
                      <div className="booking-route__stop">
                        <span className="booking-route__label">
                          <PinIcon width={14} height={14} />
                          من
                        </span>
                        <strong>{booking.from.address}</strong>
                        <small>
                          {floorLabel(booking.from.floor)} ·{' '}
                          {elevatorLabel(booking.from.elevator)}
                        </small>
                      </div>
                      <span className="booking-route__arrow" aria-hidden="true">
                        <ArrowLeftIcon width={16} height={16} />
                      </span>
                      <div className="booking-route__stop">
                        <span className="booking-route__label">
                          <PinIcon width={14} height={14} />
                          إلى
                        </span>
                        <strong>{booking.to.address}</strong>
                        <small>
                          {floorLabel(booking.to.floor)} ·{' '}
                          {elevatorLabel(booking.to.elevator)}
                        </small>
                      </div>
                    </div>

                    <div className="booking-item__foot">
                      <div className="booking-total">
                        <span>الإجمالي</span>
                        <strong>
                          {formatNumber(booking.totalPrice)}{' '}
                          <small>ج.م</small>
                        </strong>
                      </div>
                      <button
                        type="button"
                        className="btn btn-cancel"
                        onClick={() => {
                          setCancelError('')
                          setPending(booking)
                        }}
                      >
                        <CloseIcon width={16} height={16} />
                        إلغاء الحجز
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {pending && (
        <CancelModal
          booking={pending}
          error={cancelError}
          onDismiss={closeModal}
          onConfirm={confirmCancel}
        />
      )}
    </>
  )
}

function CancelModal({
  booking,
  error,
  onDismiss,
  onConfirm,
}: {
  booking: Booking
  error: string
  onDismiss: () => void
  onConfirm: () => void
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onDismiss()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onDismiss])

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onDismiss()
      }}
    >
      <div
        ref={dialogRef}
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-modal-title"
        aria-describedby="cancel-modal-text"
        tabIndex={-1}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="إغلاق نافذة الإلغاء"
          onClick={onDismiss}
        >
          <CloseIcon width={17} height={17} />
        </button>

        <span className="modal-card__icon" aria-hidden="true">
          <CloseIcon width={26} height={26} />
        </span>
        <h2 id="cancel-modal-title">إلغاء الحجز</h2>
        <p id="cancel-modal-text">
          متأكد إنك عايز تلغي حجز <strong>{booking.companyName}</strong>{' '}
          <span dir="ltr">({booking.reference})</span>؟
        </p>
        <p className="modal-note">
          هيتم حذف الحجز من قائمة حجوزاتك نهائيًا.
        </p>

        {error && (
          <p className="form-alert" role="alert">
            {error}
          </p>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onDismiss}>
            تراجع
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            تأكيد الإلغاء
          </button>
        </div>
      </div>
    </div>
  )
}
