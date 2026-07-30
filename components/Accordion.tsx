type AccordionItem = {
  question: string;
  answer: string;
};

export default function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="max-w-3xl mx-auto divide-y divide-gray-200">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none marker:hidden [&::-webkit-details-marker]:hidden">
            <span className="text-[#1A1A1A] font-semibold">{item.question}</span>
            <svg
              className="w-5 h-5 text-[#F0821E] shrink-0 transition-transform group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="mt-3 text-gray-500 text-sm leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
