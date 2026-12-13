import { useState } from 'react';

const faqs = [
  {
    question: 'What is included in the WebCraft template?',
    answer:
      'WebCraft includes five complete routes—Home, About, Contact, Sign In, and Sign Up—organized into reusable layouts, pages, and modular view components.',
  },
  {
    question: 'How is styling handled across pages?',
    answer:
      'All styling uses Tailwind CSS v4 utility classes with semantic HTML5 elements and Flowbite-inspired cards, forms, and navigation patterns.',
  },
  {
    question: 'Does the Contact page validate user input?',
    answer:
      'Yes. The Contact page includes client-side validation for name, email, and message fields and displays a confirmation banner upon submission.',
  },
  {
    question: 'Can I extend this structure with backend APIs?',
    answer:
      'Yes. Each page component is decoupled from data fetching so you can connect authentication or form endpoints directly inside the page handlers.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-screen-md px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Quick answers about the structure and features of this application.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="bg-white first:rounded-t-xl last:rounded-b-xl">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-6 py-4 text-left font-medium text-slate-900 hover:bg-slate-50 focus:outline-none"
                >
                  <span>{item.question}</span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
