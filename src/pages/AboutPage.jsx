import { Link } from 'react-router-dom';

const highlights = [
  { label: 'Core Pages', value: '5 Routes' },
  { label: 'Architecture', value: 'Layouts / Pages / Views' },
  { label: 'Styling', value: 'Tailwind CSS v4' },
  { label: 'Routing', value: 'React Router v7' },
];

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            About WebCraft
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            WebCraft is a clean, responsive 5-page Single Page Application built with React and
            Tailwind CSS following a modular Web Technologies architecture.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  {item.label}
                </div>
                <div className="mt-1 text-xl font-bold text-slate-900">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Our Approach</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every page uses semantic HTML5 landmarks, accessible form controls, and consistent
              spacing so the application remains lightweight, fast to build, and easy to deploy on
              static hosts or modern cloud platforms.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
