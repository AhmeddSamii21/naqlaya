import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Company } from '../data/companies'
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CraneIcon,
  ElevatorIcon,
  PackageIcon,
  PhoneIcon,
  PinIcon,
  RoomsIcon,
  RouteIcon,
  ShieldIcon,
  SparkIcon,
  StairsIcon,
  TruckIcon,
  UsersIcon,
  WrenchIcon,
} from './Icons'
import {
  generateBookingReference,
  loadBookings,
  saveBooking,
  type Booking,
  type TimeSlot,
} from '../lib/bookings'
import { formatDate, formatNumber } from '../lib/format'
import {
  ASSEMBLY_FEE,
  CRANE_FEE,
  PACKAGING_FEE,
  calculatePrice,
} from '../lib/pricing'

type ElevatorValue = 'yes' | 'no'
type ServiceKey = 'packaging' | 'crane' | 'assembly'
type FieldKey =
  | 'name'
  | 'phone'
  | 'fromAddress'
  | 'fromFloor'
  | 'toAddress'
  | 'toFloor'
  | 'movingDate'
  | 'timeSlot'
  | 'rooms'

interface BookingFormState {
  name: string
  phone: string
  fromAddress: string
  fromFloor: string
  fromElevator: ElevatorValue
  toAddress: string
  toFloor: string
  toElevator: ElevatorValue
  movingDate: string
  timeSlot: '' | TimeSlot
  rooms: string
  services: Record<ServiceKey, boolean>
  notes: string
}

type FormErrors = Partial<Record<FieldKey, string>>
type TouchedFields = Partial<Record<FieldKey, boolean>>

const SERVICE_OPTIONS: Array<{
  key: ServiceKey
  label: string
  fee: number
  description: string
}> = [
  {
    key: 'packaging',
    label: 'تغليف',
    fee: PACKAGING_FEE,
    description: 'تغليف الأثاث والقطع القابلة للكسر',
  },
  {
    key: 'crane',
    label: 'ونش',
    fee: CRANE_FEE,
    description: 'رفع وتنزيل الأثاث من الأدوار المرتفعة',
  },
  {
    key: 'assembly',
    label: 'فك وتركيب',
    fee: ASSEMBLY_FEE,
    description: 'فك وتركيب غرف النوم والدواليب',
  },
]

const SERVICE_ICONS = {
  packaging: PackageIcon,
  crane: CraneIcon,
  assembly: WrenchIcon,
}

const ROOM_OPTIONS = [
  { value: '1', label: 'غرفة واحدة' },
  { value: '2', label: 'غرفتان' },
  { value: '3', label: '3 غرف' },
  { value: '4', label: '4 غرف' },
  { value: '5', label: '5 غرف' },
]

const TIME_SLOTS: TimeSlot[] = ['صباحاً', 'ظهراً', 'مساءً']

const FIELD_IDS: Record<FieldKey, string> = {
  name: 'booking-name',
  phone: 'booking-phone',
  fromAddress: 'booking-from-address',
  fromFloor: 'booking-from-floor',
  toAddress: 'booking-to-address',
  toFloor: 'booking-to-floor',
  movingDate: 'booking-date',
  timeSlot: 'booking-time-slot',
  rooms: 'booking-rooms',
}

const FIELD_ORDER: FieldKey[] = [
  'name',
  'phone',
  'fromAddress',
  'fromFloor',
  'toAddress',
  'toFloor',
  'movingDate',
  'timeSlot',
  'rooms',
]

const initialForm: BookingFormState = {
  name: '',
  phone: '',
  fromAddress: '',
  fromFloor: '',
  fromElevator: 'yes',
  toAddress: '',
  toFloor: '',
  toElevator: 'yes',
  movingDate: '',
  timeSlot: '',
  rooms: '1',
  services: {
    packaging: false,
    crane: false,
    assembly: false,
  },
  notes: '',
}

function getTodayIso(): string {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

function validate(form: BookingFormState): FormErrors {
  const errors: FormErrors = {}

  if (form.name.trim().length < 3) {
    errors.name = 'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).'
  }

  if (!form.phone.trim()) {
    errors.phone = 'رقم الموبايل مطلوب.'
  } else if (!/^01\d{9}$/.test(form.phone.trim())) {
    errors.phone = 'رقم الموبايل يجب أن يكون 11 رقمًا ويبدأ بـ 01.'
  }

  if (!form.fromAddress.trim()) {
    errors.fromAddress = 'يرجى إدخال عنوان النقل من.'
  }

  const fromFloor = Number(form.fromFloor)
  if (!form.fromFloor.trim()) {
    errors.fromFloor = 'يرجى إدخال رقم الدور.'
  } else if (!Number.isInteger(fromFloor) || fromFloor < 0 || fromFloor > 60) {
    errors.fromFloor = 'أدخل دورًا صحيحًا من 0 إلى 60.'
  }

  if (!form.toAddress.trim()) {
    errors.toAddress = 'يرجى إدخال عنوان النقل إلى.'
  }

  const toFloor = Number(form.toFloor)
  if (!form.toFloor.trim()) {
    errors.toFloor = 'يرجى إدخال رقم الدور.'
  } else if (!Number.isInteger(toFloor) || toFloor < 0 || toFloor > 60) {
    errors.toFloor = 'أدخل دورًا صحيحًا من 0 إلى 60.'
  }

  if (!form.movingDate) {
    errors.movingDate = 'يرجى اختيار تاريخ النقل.'
  } else if (form.movingDate < getTodayIso()) {
    errors.movingDate = 'تاريخ النقل يجب أن يكون اليوم أو لاحقًا.'
  }

  if (!form.timeSlot) {
    errors.timeSlot = 'يرجى اختيار الفترة الزمنية.'
  }

  const rooms = Number(form.rooms)
  if (!Number.isInteger(rooms) || rooms < 1 || rooms > 5) {
    errors.rooms = 'اختر عدد غرف من 1 إلى 5.'
  }

  return errors
}

function floorLabel(floor: number): string {
  return floor === 0 ? 'الدور الأرضي' : `الدور ${floor}`
}

export default function BookingPanel({
  company,
  onSuccess,
}: {
  company: Company
  onSuccess?: () => void
}) {
  const [form, setForm] = useState<BookingFormState>(initialForm)
  const [touched, setTouched] = useState<TouchedFields>({})
  const [attempted, setAttempted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [booking, setBooking] = useState<Booking | null>(null)

  const today = getTodayIso()
  const errors = validate(form)
  const hasErrors = Object.keys(errors).length > 0

  const price = useMemo(
    () =>
      calculatePrice({
        basePrice: company.priceFrom,
        rooms: Number(form.rooms) || 1,
        crane: form.services.crane,
        packaging: form.services.packaging,
        assembly: form.services.assembly,
        fromFloor: Number(form.fromFloor) || 0,
        fromElevator: form.fromElevator === 'yes',
        toFloor: Number(form.toFloor) || 0,
        toElevator: form.toElevator === 'yes',
      }),
    [
      company.priceFrom,
      form.rooms,
      form.services,
      form.fromFloor,
      form.fromElevator,
      form.toFloor,
      form.toElevator,
    ],
  )

  function update<K extends keyof BookingFormState>(
    key: K,
    value: BookingFormState[K],
  ) {
    setForm((previous) => ({ ...previous, [key]: value }))
  }

  function toggleService(key: ServiceKey) {
    setForm((previous) => ({
      ...previous,
      services: { ...previous.services, [key]: !previous.services[key] },
    }))
  }

  function touch(key: FieldKey) {
    setTouched((previous) => ({ ...previous, [key]: true }))
  }

  function errorFor(key: FieldKey): string | undefined {
    if (!attempted && !touched[key]) return undefined
    return errors[key]
  }

  function fieldClass(key: FieldKey): string {
    return `field${errorFor(key) ? ' is-invalid' : ''}`
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
    setSubmitError('')

    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key])
      if (firstInvalid) {
        requestAnimationFrame(() => {
          document.getElementById(FIELD_IDS[firstInvalid])?.focus()
        })
      }
      return
    }

    const rooms = Number(form.rooms)
    const selectedServices = SERVICE_OPTIONS.filter(
      (option) => form.services[option.key],
    ).map((option) => option.label)

    const existing = loadBookings()
    const newBooking: Booking = {
      reference: generateBookingReference(existing),
      companyId: company.id,
      companyName: company.name,
      customerName: form.name.trim(),
      phone: form.phone.trim(),
      from: {
        address: form.fromAddress.trim(),
        floor: Number(form.fromFloor),
        elevator: form.fromElevator === 'yes',
      },
      to: {
        address: form.toAddress.trim(),
        floor: Number(form.toFloor),
        elevator: form.toElevator === 'yes',
      },
      movingDate: form.movingDate,
      timeSlot: form.timeSlot as TimeSlot,
      rooms,
      services: selectedServices,
      notes: form.notes.trim(),
      totalPrice: price.total,
      createdAt: new Date().toISOString(),
    }

    if (!saveBooking(newBooking)) {
      setSubmitError(
        'تعذّر حفظ الحجز على هذا المتصفح. يرجى المحاولة مرة أخرى.',
      )
      return
    }

    setBooking(newBooking)
    onSuccess?.()
    requestAnimationFrame(() => {
      document
        .getElementById('booking')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  if (booking) {
    return <BookingSuccess booking={booking} />
  }

  return (
    <div className="booking-layout">
      <form className="booking-card" onSubmit={handleSubmit} noValidate>
        <div className="booking-card__head">
          <span className="booking-card__icon">
            <TruckIcon width={22} height={22} />
          </span>
          <div>
            <h3>بيانات الحجز</h3>
            <p>املأ التفاصيل التالية وسنحسب لك السعر التقديري فورًا.</p>
          </div>
        </div>

        <section className="form-section" aria-labelledby="contact-heading">
          <h4 className="form-section__title" id="contact-heading">
            بيانات التواصل
          </h4>
          <div className="form-grid">
            <label className={fieldClass('name')} htmlFor={FIELD_IDS.name}>
              <span className="field-label">
                <UsersIcon width={15} height={15} />
                الاسم بالكامل
              </span>
              <input
                id={FIELD_IDS.name}
                type="text"
                autoComplete="name"
                placeholder="مثال: أحمد محمد"
                value={form.name}
                aria-invalid={Boolean(errorFor('name'))}
                aria-describedby={
                  errorFor('name') ? `${FIELD_IDS.name}-error` : undefined
                }
                onChange={(event) => update('name', event.target.value)}
                onBlur={() => touch('name')}
              />
              {errorFor('name') && (
                <span className="field-error" id={`${FIELD_IDS.name}-error`}>
                  {errorFor('name')}
                </span>
              )}
            </label>

            <label className={fieldClass('phone')} htmlFor={FIELD_IDS.phone}>
              <span className="field-label">
                <PhoneIcon width={15} height={15} />
                رقم الموبايل
              </span>
              <input
                id={FIELD_IDS.phone}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={11}
                dir="ltr"
                className="phone-input"
                placeholder="01xxxxxxxxx"
                value={form.phone}
                aria-invalid={Boolean(errorFor('phone'))}
                aria-describedby={
                  errorFor('phone') ? `${FIELD_IDS.phone}-error` : undefined
                }
                onChange={(event) => update('phone', event.target.value)}
                onBlur={() => touch('phone')}
              />
              {errorFor('phone') && (
                <span className="field-error" id={`${FIELD_IDS.phone}-error`}>
                  {errorFor('phone')}
                </span>
              )}
            </label>
          </div>
        </section>

        <section className="form-section" aria-labelledby="from-heading">
          <h4 className="form-section__title" id="from-heading">
            <PinIcon width={17} height={17} />
            النقل من
          </h4>
          <div className="form-grid">
            <label
              className={`${fieldClass('fromAddress')} span-2`}
              htmlFor={FIELD_IDS.fromAddress}
            >
              <span className="field-label">العنوان بالتفصيل</span>
              <input
                id={FIELD_IDS.fromAddress}
                type="text"
                placeholder="الشارع، رقم العمارة، المنطقة"
                value={form.fromAddress}
                aria-invalid={Boolean(errorFor('fromAddress'))}
                aria-describedby={
                  errorFor('fromAddress')
                    ? `${FIELD_IDS.fromAddress}-error`
                    : undefined
                }
                onChange={(event) => update('fromAddress', event.target.value)}
                onBlur={() => touch('fromAddress')}
              />
              {errorFor('fromAddress') && (
                <span
                  className="field-error"
                  id={`${FIELD_IDS.fromAddress}-error`}
                >
                  {errorFor('fromAddress')}
                </span>
              )}
            </label>

            <label className={fieldClass('fromFloor')} htmlFor={FIELD_IDS.fromFloor}>
              <span className="field-label">
                <StairsIcon width={15} height={15} />
                الدور
              </span>
              <input
                id={FIELD_IDS.fromFloor}
                type="number"
                min={0}
                max={60}
                inputMode="numeric"
                placeholder="مثال: 3"
                value={form.fromFloor}
                aria-invalid={Boolean(errorFor('fromFloor'))}
                aria-describedby={
                  errorFor('fromFloor')
                    ? `${FIELD_IDS.fromFloor}-error`
                    : undefined
                }
                onChange={(event) => update('fromFloor', event.target.value)}
                onBlur={() => touch('fromFloor')}
              />
              {errorFor('fromFloor') && (
                <span
                  className="field-error"
                  id={`${FIELD_IDS.fromFloor}-error`}
                >
                  {errorFor('fromFloor')}
                </span>
              )}
            </label>

            <div
              className="field"
              role="group"
              aria-labelledby="from-elevator-label"
            >
              <span className="field-label" id="from-elevator-label">
                <ElevatorIcon width={15} height={15} />
                يوجد مصعد؟
              </span>
              <div className="segmented">
                <label className={form.fromElevator === 'yes' ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="from-elevator"
                    value="yes"
                    checked={form.fromElevator === 'yes'}
                    onChange={() => update('fromElevator', 'yes')}
                  />
                  يوجد
                </label>
                <label className={form.fromElevator === 'no' ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="from-elevator"
                    value="no"
                    checked={form.fromElevator === 'no'}
                    onChange={() => update('fromElevator', 'no')}
                  />
                  لا يوجد
                </label>
              </div>
            </div>
          </div>
        </section>

        <section className="form-section" aria-labelledby="to-heading">
          <h4 className="form-section__title" id="to-heading">
            <RouteIcon width={17} height={17} />
            النقل إلى
          </h4>
          <div className="form-grid">
            <label
              className={`${fieldClass('toAddress')} span-2`}
              htmlFor={FIELD_IDS.toAddress}
            >
              <span className="field-label">العنوان بالتفصيل</span>
              <input
                id={FIELD_IDS.toAddress}
                type="text"
                placeholder="الشارع، رقم العمارة، المنطقة"
                value={form.toAddress}
                aria-invalid={Boolean(errorFor('toAddress'))}
                aria-describedby={
                  errorFor('toAddress')
                    ? `${FIELD_IDS.toAddress}-error`
                    : undefined
                }
                onChange={(event) => update('toAddress', event.target.value)}
                onBlur={() => touch('toAddress')}
              />
              {errorFor('toAddress') && (
                <span
                  className="field-error"
                  id={`${FIELD_IDS.toAddress}-error`}
                >
                  {errorFor('toAddress')}
                </span>
              )}
            </label>

            <label className={fieldClass('toFloor')} htmlFor={FIELD_IDS.toFloor}>
              <span className="field-label">
                <StairsIcon width={15} height={15} />
                الدور
              </span>
              <input
                id={FIELD_IDS.toFloor}
                type="number"
                min={0}
                max={60}
                inputMode="numeric"
                placeholder="مثال: 5"
                value={form.toFloor}
                aria-invalid={Boolean(errorFor('toFloor'))}
                aria-describedby={
                  errorFor('toFloor')
                    ? `${FIELD_IDS.toFloor}-error`
                    : undefined
                }
                onChange={(event) => update('toFloor', event.target.value)}
                onBlur={() => touch('toFloor')}
              />
              {errorFor('toFloor') && (
                <span
                  className="field-error"
                  id={`${FIELD_IDS.toFloor}-error`}
                >
                  {errorFor('toFloor')}
                </span>
              )}
            </label>

            <div
              className="field"
              role="group"
              aria-labelledby="to-elevator-label"
            >
              <span className="field-label" id="to-elevator-label">
                <ElevatorIcon width={15} height={15} />
                يوجد مصعد؟
              </span>
              <div className="segmented">
                <label className={form.toElevator === 'yes' ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="to-elevator"
                    value="yes"
                    checked={form.toElevator === 'yes'}
                    onChange={() => update('toElevator', 'yes')}
                  />
                  يوجد
                </label>
                <label className={form.toElevator === 'no' ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="to-elevator"
                    value="no"
                    checked={form.toElevator === 'no'}
                    onChange={() => update('toElevator', 'no')}
                  />
                  لا يوجد
                </label>
              </div>
            </div>
          </div>
        </section>

        <section className="form-section" aria-labelledby="move-heading">
          <h4 className="form-section__title" id="move-heading">
            <CalendarIcon width={17} height={17} />
            موعد النقل
          </h4>
          <div className="form-grid form-grid--3">
            <label
              className={fieldClass('movingDate')}
              htmlFor={FIELD_IDS.movingDate}
            >
              <span className="field-label">تاريخ النقل</span>
              <input
                id={FIELD_IDS.movingDate}
                type="date"
                min={today}
                value={form.movingDate}
                aria-invalid={Boolean(errorFor('movingDate'))}
                aria-describedby={
                  errorFor('movingDate')
                    ? `${FIELD_IDS.movingDate}-error`
                    : undefined
                }
                onChange={(event) => update('movingDate', event.target.value)}
                onBlur={() => touch('movingDate')}
              />
              {errorFor('movingDate') && (
                <span
                  className="field-error"
                  id={`${FIELD_IDS.movingDate}-error`}
                >
                  {errorFor('movingDate')}
                </span>
              )}
            </label>

            <label
              className={fieldClass('timeSlot')}
              htmlFor={FIELD_IDS.timeSlot}
            >
              <span className="field-label">
                <ClockIcon width={15} height={15} />
                الفترة الزمنية
              </span>
              <select
                id={FIELD_IDS.timeSlot}
                value={form.timeSlot}
                aria-invalid={Boolean(errorFor('timeSlot'))}
                aria-describedby={
                  errorFor('timeSlot')
                    ? `${FIELD_IDS.timeSlot}-error`
                    : undefined
                }
                onChange={(event) =>
                  update('timeSlot', event.target.value as '' | TimeSlot)
                }
                onBlur={() => touch('timeSlot')}
              >
                <option value="">اختر الفترة</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errorFor('timeSlot') && (
                <span className="field-error" id={`${FIELD_IDS.timeSlot}-error`}>
                  {errorFor('timeSlot')}
                </span>
              )}
            </label>

            <label className={fieldClass('rooms')} htmlFor={FIELD_IDS.rooms}>
              <span className="field-label">
                <RoomsIcon width={15} height={15} />
                عدد الغرف
              </span>
              <select
                id={FIELD_IDS.rooms}
                value={form.rooms}
                aria-invalid={Boolean(errorFor('rooms'))}
                aria-describedby={
                  errorFor('rooms') ? `${FIELD_IDS.rooms}-error` : undefined
                }
                onChange={(event) => update('rooms', event.target.value)}
                onBlur={() => touch('rooms')}
              >
                {ROOM_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errorFor('rooms') && (
                <span className="field-error" id={`${FIELD_IDS.rooms}-error`}>
                  {errorFor('rooms')}
                </span>
              )}
            </label>
          </div>
        </section>

        <section className="form-section" aria-labelledby="services-heading">
          <h4 className="form-section__title" id="services-heading">
            <SparkIcon width={17} height={17} />
            خدمات إضافية
          </h4>
          <div className="check-grid">
            {SERVICE_OPTIONS.map((option) => {
              const Icon = SERVICE_ICONS[option.key]
              return (
                <label
                  key={option.key}
                  className={`check-card${
                    form.services[option.key] ? ' is-checked' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.services[option.key]}
                    onChange={() => toggleService(option.key)}
                  />
                  <span className="check-card__icon">
                    <Icon width={18} height={18} />
                  </span>
                  <span className="check-card__copy">
                    <strong>{option.label}</strong>
                    <small>{option.description}</small>
                  </span>
                  <span className="check-card__fee">
                    +{formatNumber(option.fee)} ج.م
                  </span>
                </label>
              )
            })}
          </div>

          <label className="field notes-field" htmlFor="booking-notes">
            <span className="field-label">ملاحظات إضافية (اختياري)</span>
            <textarea
              id="booking-notes"
              rows={3}
              maxLength={300}
              placeholder="أي تفاصيل تساعد الفريق، مثل وجود بيانو أو قطع قابلة للكسر..."
              value={form.notes}
              onChange={(event) => update('notes', event.target.value)}
            />
          </label>
        </section>

        {attempted && hasErrors && (
          <p className="form-alert" role="alert">
            راجع الحقول المحددة بالأحمر لإتمام الحجز.
          </p>
        )}

        {submitError && (
          <p className="form-alert" role="alert">
            {submitError}
          </p>
        )}

        <div className="booking-actions">
          <p className="booking-hint">
            <ShieldIcon width={15} height={15} />
            بياناتك تُستخدم فقط لتأكيد الحجز ولا تُشارك مع أي طرف آخر.
          </p>
          <button type="submit" className="btn btn-primary btn-lg">
            <CheckIcon width={17} height={17} />
            تأكيد الحجز
          </button>
        </div>
      </form>

      <aside className="price-column" aria-label="تقدير السعر">
        <div className="price-card">
          <div className="price-card__head">
            <span className="section-kicker">
              <SparkIcon width={15} height={15} />
              تقدير السعر
            </span>
            <h3>ملخص السعر</h3>
            <p>يتحدّث تلقائيًا مع كل تفصيلة تختارها.</p>
          </div>

          <ul className="price-lines">
            {price.lines.map((line) => (
              <li key={line.id}>
                <span>{line.label}</span>
                <strong>{formatNumber(line.amount)} ج.م</strong>
              </li>
            ))}
          </ul>

          <div className="price-total" aria-live="polite">
            <span>الإجمالي التقديري</span>
            <strong>
              {formatNumber(price.total)} <small>ج.م</small>
            </strong>
          </div>

          <p className="price-note">
            السعر تقديري وقد يختلف قليلًا بعد معاينة الأثاث. يشمل رسم الغرف
            الإضافية والخدمات المختارة ورسوم الأدوار بدون مصعد.
          </p>
        </div>
      </aside>
    </div>
  )
}

function BookingSuccess({ booking }: { booking: Booking }) {
  return (
    <div className="success-card" role="status">
      <span className="success-card__icon">
        <CheckIcon width={34} height={34} />
      </span>
      <span className="section-kicker">تم تأكيد الحجز</span>
      <h2>تم حفظ حجزك بنجاح</h2>
      <p>
        احتفظ برقم الحجز للرجوع إليه، وسيتواصل معك فريق الشركة لتأكيد
        التفاصيل.
      </p>

      <div className="success-reference">
        <span>رقم الحجز</span>
        <strong dir="ltr">{booking.reference}</strong>
      </div>

      <dl className="success-details">
        <div>
          <dt>الشركة</dt>
          <dd>{booking.companyName}</dd>
        </div>
        <div>
          <dt>التاريخ</dt>
          <dd>{formatDate(booking.movingDate)}</dd>
        </div>
        <div>
          <dt>الفترة الزمنية</dt>
          <dd>{booking.timeSlot}</dd>
        </div>
        <div>
          <dt>عدد الغرف</dt>
          <dd>{booking.rooms} غرف</dd>
        </div>
        <div className="span-2">
          <dt>من</dt>
          <dd>
            {booking.from.address} — {floorLabel(booking.from.floor)}
          </dd>
        </div>
        <div className="span-2">
          <dt>إلى</dt>
          <dd>
            {booking.to.address} — {floorLabel(booking.to.floor)}
          </dd>
        </div>
        {booking.services.length > 0 && (
          <div className="span-2">
            <dt>الخدمات</dt>
            <dd>{booking.services.join('، ')}</dd>
          </div>
        )}
        <div>
          <dt>الإجمالي</dt>
          <dd className="success-total">
            {formatNumber(booking.totalPrice)} ج.م
          </dd>
        </div>
      </dl>

      <div className="success-actions">
        <Link to="/" className="btn btn-primary btn-lg">
          العودة للرئيسية
        </Link>
        <Link to="/my-bookings" className="btn btn-outline btn-lg">
          <CalendarIcon width={17} height={17} />
          عرض حجوزاتي
        </Link>
      </div>
    </div>
  )
}
