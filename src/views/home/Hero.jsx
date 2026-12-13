import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-screen-xl px-4 py-16 text-center sm:px-6 lg:py-24 lg:px-8">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-medium text-blue-700">
          <span>Modern Web Architecture</span>
          <span aria-hidden="true">&bull;</span>
          <span>React + Tailwind CSS</span>
        </div>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Build clean, responsive websites with WebCraft
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          A modular Single Page Application crafted with semantic HTML5, reusable layouts,
          and Flowbite-inspired Tailwind CSS components for fast modern interfaces.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            to="/register"
            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 sm:w-auto"
          >
            Get Started
            <svg
              className="ml-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            to="/about"
            className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 sm:w-auto"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
