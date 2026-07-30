type TimelineStep = {
  label: string;
  date: string;
};

export default function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-4">
      {steps.map((step, index) => (
        <li key={step.label} className="flex md:flex-1 md:flex-col items-start md:items-center gap-4 md:gap-0">
          <div className="flex md:flex-col items-center gap-0 md:gap-4 shrink-0">
            <span className="w-4 h-4 rounded-full bg-[#F0821E] shrink-0" />
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="w-0.5 h-8 md:h-0.5 md:w-full bg-gray-200 md:mt-[-9px]"
              />
            )}
          </div>
          <div className="md:text-center md:mt-4">
            <p className="text-[#F0821E] text-xs font-semibold uppercase tracking-wider">
              {step.date}
            </p>
            <p className="text-[#1A1A1A] font-semibold mt-1">{step.label}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
