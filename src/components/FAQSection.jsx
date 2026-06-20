import { useState } from 'react';

const faqs = [
  {
    question: 'What does my child need to participate in this online workshop?',
    answer:
      'Your child needs a laptop or desktop computer with a stable internet connection. No prior coding or robotics experience is required — we start from absolute zero. We recommend a webcam for a better interactive experience with the instructor.',
  },
  {
    question: 'Is the workshop live or pre-recorded?',
    answer:
      'All sessions are conducted live by expert instructors. This allows real-time Q&A, hands-on practice, and direct feedback. Session recordings are also shared afterward so students can revisit concepts at their own pace.',
  },
  {
    question: 'What is the refund policy?',
    answer:
      'We offer a full refund within 7 days of enrollment if you are not satisfied. After the first session, a 50% refund is available up to 3 days after. Post that, no refund is applicable. Please contact support@kidrove.com for any queries.',
  },
  {
    question: 'Will my child get a certificate after the workshop?',
    answer:
      'Yes! Every child who successfully completes all 4 weeks of the workshop will receive a digitally verified Certificate of Completion from KidRove. This certificate can be shared on portfolios and resumes.',
  },
  {
    question: 'How many kids are in each batch?',
    answer:
      'Each batch is intentionally kept small — a maximum of 30 students — to ensure every child gets personalized attention from the instructor. Early enrollment is recommended as seats fill up quickly!',
  },
];

const FAQItem = ({ faq, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open
          ? 'border-brand-purple shadow-md shadow-purple-100'
          : 'border-gray-200 hover:border-purple-200'
      }`}
    >
      <button
        id={`faq-btn-${index}`}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className={`font-display font-semibold text-base sm:text-lg pr-4 transition-colors ${open ? 'text-brand-purple' : 'text-brand-dark group-hover:text-brand-purple'}`}>
          {faq.question}
        </span>
        <span
          className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
            open ? 'bg-brand-purple text-white rotate-45' : 'bg-gray-100 text-gray-500'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-5 bg-white">
          <div className="border-t border-gray-100 pt-4">
            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-full px-4 py-1.5 mb-4">
            <span className="text-indigo-500">❓</span>
            <span className="text-indigo-600 text-sm font-semibold">Frequently Asked Questions</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark mb-3">
            Got Questions? We Have{' '}
            <span className="text-gradient-2">Answers!</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Here are the most common questions parents ask before enrolling.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Still have questions? */}
        <div className="mt-12 text-center bg-white border border-gray-200 rounded-2xl p-8">
          <div className="text-4xl mb-3">💬</div>
          <h3 className="font-display font-bold text-xl text-brand-dark mb-2">
            Still have a question?
          </h3>
          <p className="text-gray-500 mb-5">
            Our team is happy to help! Reach out and we'll respond within 24 hours.
          </p>
          <a
            href="mailto:support@kidrove.com"
            className="inline-flex items-center gap-2 bg-brand-purple hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300"
          >
            📧 Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
