// Üst bar + ana menü
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Ana Sayfa', end: true },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/urunlerimiz', label: 'Ürünlerimiz' },
  { to: '/markalarimiz', label: 'Markalarımız' },
  { to: '/blog', label: 'Blog' },
  { to: '/egitimlerimiz', label: 'Eğitimlerimiz' },
  { to: '/teknik-servis', label: 'Teknik Servis' },
  { to: '/iletisim', label: 'İletişim' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contacts">
            <a href="tel:+902323685410">(+90) 232 368 54 10</a>
            <span className="topbar-sep" aria-hidden="true">|</span>
            <a href="mailto:info@3smedikal.com">info@3smedikal.com</a>
          </div>
          <div className="topbar-links">
            <span>Pzt–Cum 9:00–18:00 · Cmt 10:00–14:00</span>
            <a
              href="https://www.instagram.com/3s_medikal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/3smedikaldisdeposu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="logo" onClick={() => setOpen(false)}>
            <img
              className="logo-mark"
              src="/images/logo-mark.png"
              alt="3S Medikal logosu"
            />
            <span className="logo-text">
              3S{' '}
              MEDİKAL
              <small>Stok · Servis · Satış</small>
            </span>
          </Link>

          <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Ana menü">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
