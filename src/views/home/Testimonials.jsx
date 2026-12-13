const testimonials = [
  {
    quote:
      'The layouts, pages, and views structure made it effortless to organize our web course project and keep every section clean.',
    name: 'Amina Tariq',
    role: 'Frontend Developer',
    initials: 'AT',
  },
  {
    quote:
      'Responsive out of the box with crisp Tailwind spacing and accessible forms. Everything feels cohesive across desktop and mobile.',
    name: 'Bilal Ahmed',
    role: 'UI Engineer',
    initials: 'BA',
  },
  {
    quote:
      'Zero bloat and fast navigation between pages. A great foundation for building modern React single-page applications.',
    name: 'Sara Khan',
    role: 'Product Designer',
    initials: 'SK',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by developers and students
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Feedback from builders using clean component patterns.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-sm leading-relaxed text-slate-700">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                  {item.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-500">{item.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
