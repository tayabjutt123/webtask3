import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        >
          <Link to="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white">
              W
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              WebCraft
            </span>
          </Link>

          <div className="flex items-center gap-2 md:order-2">
            <Link
              to="/login"
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Sign Up
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-controls="mobile-nav"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-200 md:hidden"
            >
              <span className="sr-only">Toggle navigation menu</span>
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          <div
            id="mobile-nav"
            className={`${menuOpen ? 'block' : 'hidden'} w-full md:order-1 md:flex md:w-auto`}
          >
            <ul className="mt-4 flex flex-col gap-1 rounded-lg border border-slate-100 bg-slate-50 p-3 font-medium md:mt-0 md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm transition md:p-0 ${
                        isActive
                          ? 'bg-blue-700 text-white md:bg-transparent md:text-blue-700'
                          : 'text-slate-700 hover:bg-slate-100 md:hover:bg-transparent md:hover:text-blue-700'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-blue-700 text-xs font-bold text-white">
                W
              </span>
              <span className="text-lg font-semibold text-slate-900">WebCraft</span>
            </Link>
            <ul className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-blue-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-700">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-700">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-700">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
          <hr className="my-6 border-slate-200" />
          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} WebCraft. Built with React &amp; Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
