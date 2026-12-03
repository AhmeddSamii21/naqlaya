import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CloseIcon, MenuIcon, TruckIcon } from './Icons'

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          to="/"
          className="brand"
          aria-label="نقلاية NAQLAYA — الصفحة الرئيسية"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            <TruckIcon width={24} height={24} />
          </span>
          <span className="brand-copy">
            <span className="brand-name">نقلاية</span>
            <span className="brand-latin">NAQLAYA</span>
          </span>
        </Link>

        <span className="demo-badge" title="نسخة تجريبية">
          DEMO
        </span>

        <nav
          className={`main-nav${open ? ' is-open' : ''}`}
          id="main-nav"
          aria-label="التنقل الرئيسي"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link${isActive ? ' is-active' : ''}`
            }
            onClick={() => setOpen(false)}
          >
            الرئيسية
          </NavLink>
          <NavLink
            to="/companies"
            className={({ isActive }) =>
              `nav-link${isActive ? ' is-active' : ''}`
            }
            onClick={() => setOpen(false)}
          >
            الشركات
          </NavLink>
          <NavLink
            to="/my-bookings"
            className={({ isActive }) =>
              `nav-link${isActive ? ' is-active' : ''}`
            }
            onClick={() => setOpen(false)}
          >
            حجوزاتي
          </NavLink>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}
