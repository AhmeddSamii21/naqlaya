import { Link } from 'react-router-dom'
import { PinIcon, TruckIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link
            to="/"
            className="footer-logo"
            aria-label="نقلاية NAQLAYA — الصفحة الرئيسية"
          >
            <span className="brand-mark brand-mark--footer">
              <TruckIcon width={22} height={22} />
            </span>
            <span>
              <strong>نقلاية</strong>
              <span className="footer-latin">NAQLAYA</span>
            </span>
          </Link>
          <p>
            نسخة تجريبية لأغراض العرض فقط — بيانات الشركات والأسعار تقديرية.
          </p>
        </div>

        <nav className="footer-links" aria-label="روابط التذييل">
          <Link to="/">الرئيسية</Link>
          <Link to="/companies">الشركات</Link>
          <Link to="/my-bookings">حجوزاتي</Link>
        </nav>

        <div className="footer-meta">
          <span className="footer-location">
            <PinIcon width={16} height={16} />
            القاهرة، مصر
          </span>
          <span>© 2026 نقلاية — جميع الحقوق محفوظة</span>
        </div>
      </div>
    </footer>
  )
}
