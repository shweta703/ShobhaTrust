import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX, HiChevronDown } from 'react-icons/hi';
import { navLinks, routes } from '../../data/content';
import { logo } from '../../constants/brand';
import DonateButton from '../ui/DonateButton';
import './Navbar.css';

/* ── Desktop dropdown panel ── */
function DropdownPanel({ items, onClose }) {
  return (
    <motion.ul
      className="navbar__dropdown"
      initial={{ opacity: 0, y: -6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      role="menu"
    >
      {items.map((item) => (
        <li key={item.label} role="none">
          <Link
            to={item.to}
            className="navbar__drop-item"
            role="menuitem"
            onClick={onClose}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </motion.ul>
  );
}

/* ── Single desktop nav item (with optional dropdown) ── */
function NavItem({ link }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!link.dropdown) {
    return (
      <li>
        <NavLink
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) =>
            `navbar__link${isActive ? ' navbar__link--active' : ''}`
          }
        >
          {link.label}
        </NavLink>
      </li>
    );
  }

  return (
    <li
      className="navbar__drop-wrap"
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <NavLink
        to={link.to}
        end={link.to === '/'}
        className={({ isActive }) =>
          `navbar__link navbar__link--drop${isActive ? ' navbar__link--active' : ''}`
        }
        aria-haspopup="menu"
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {link.label}
        <HiChevronDown
          className={`navbar__chevron${open ? ' navbar__chevron--up' : ''}`}
          aria-hidden="true"
        />
      </NavLink>
      <AnimatePresence>
        {open && <DropdownPanel items={link.dropdown} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </li>
  );
}

/* ── Root navbar ── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState({ open: false, mobileIdx: null, path: '' });
  const { pathname } = useLocation();

  const menuOpen = menuState.open && menuState.path === pathname;
  const mobileOpenIdx = menuOpen ? menuState.mobileIdx : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuState({ open: false, mobileIdx: null, path: pathname });
  const toggleMenu = () => {
    setMenuState((prev) => (
      prev.open && prev.path === pathname
        ? { open: false, mobileIdx: null, path: pathname }
        : { open: true, mobileIdx: null, path: pathname }
    ));
  };
  const toggleMobileSubmenu = (idx) => {
    setMenuState((prev) => ({
      open: true,
      path: pathname,
      mobileIdx: prev.mobileIdx === idx ? null : idx,
    }));
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuState({ open: false, mobileIdx: null, path: pathname });
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, pathname]);

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to={routes.home} className="navbar__logo" aria-label="Shobha Trust home" onClick={closeMenu}>
            <img src={logo} alt="Shobha Trust — Every Life Deserves a Chance" className="navbar__logo-img" />
          </Link>

          <div className="navbar__desktop">
            <nav className="navbar__nav" aria-label="Main navigation">
              <ul className="navbar__links">
                {navLinks.map((link) => (
                  <NavItem key={link.to} link={link} />
                ))}
              </ul>
            </nav>

            <div className="navbar__actions">
              <DonateButton to={routes.donate} className="navbar__donate" />
            </div>
          </div>

          <button
            type="button"
            className="navbar__toggle"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <HiX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="navbar__mobile"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="navbar__mobile-links">
              {navLinks.map((link, idx) => (
                <li key={link.to} className="navbar__mobile-item">
                  {link.dropdown ? (
                    <>
                      <div className="navbar__mobile-item-row">
                        <NavLink
                          to={link.to}
                          end={link.to === '/'}
                          className={({ isActive }) =>
                            `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
                          }
                          onClick={closeMenu}
                        >
                          {link.label}
                        </NavLink>
                        <button
                          type="button"
                          className="navbar__mobile-chevron-btn"
                          onClick={() => toggleMobileSubmenu(idx)}
                          aria-label={`Toggle ${link.label} submenu`}
                          aria-expanded={mobileOpenIdx === idx}
                        >
                          <HiChevronDown
                            className={`navbar__chevron${mobileOpenIdx === idx ? ' navbar__chevron--up' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {mobileOpenIdx === idx && (
                          <motion.ul
                            className="navbar__mobile-sub"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden' }}
                          >
                            {link.dropdown.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  to={sub.to}
                                  className="navbar__mobile-sublink"
                                  onClick={closeMenu}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
                      }
                      onClick={closeMenu}
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>

            <DonateButton to={routes.donate} size="mobile" onClick={closeMenu} />
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
