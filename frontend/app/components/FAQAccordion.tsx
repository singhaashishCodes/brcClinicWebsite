
"use client";

import { useState } from "react";

interface FAQAccordionProps {
  points: string[];
}

export default function FAQAccordion({
  points,
}: FAQAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="mt-6 space-y-3">
      {points.map((point, i) => {
        const [question, ...answerParts] = point.split("? ");
        const answer = answerParts.join("? ");
        const isOpen = activeIndex === i;

        return (
          <div
            key={i}
            className="rounded-xl border border-slate-900 bg-slate-50 overflow-hidden"
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(isOpen ? null : i)
              }
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold text-[#102D50]"
            >
              <span>{question}?</span>

              <span
                className={`text-xl text-teal-700 transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            {isOpen && (
              <div className="px-5 pb-5 leading-7 text-slate-800">
                {answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
