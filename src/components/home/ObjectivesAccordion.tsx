'use client'

import React, { useState } from 'react'

export type ObjectiveItem = {
  title: string
  description: string
}

type ObjectivesAccordionProps = {
  items: ReadonlyArray<ObjectiveItem>
}

export function ObjectivesAccordion({ items }: ObjectivesAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mx-auto w-full max-w-[760px] space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div key={item.title} className="ogs-accordion-item px-5 py-4 md:px-6 md:py-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="ogs-accordion-num" aria-hidden="true">
                  {idx + 1}
                </span>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="text-left text-[15.5px] font-medium tracking-[-0.015em] text-[#18181b] md:text-[16.5px]"
                >
                  {item.title}
                </button>
              </div>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={isOpen ? `Collapse ${item.title}` : `Expand ${item.title}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={`ogs-accordion-toggle ${
                  isOpen ? 'ogs-accordion-toggle--open' : 'ogs-accordion-toggle--closed'
                }`}
              >
                {isOpen ? (
                  <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M7 2.8V11.2M2.8 7H11.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>
            </div>
            {isOpen && (
              <p className="mt-3 pl-12 pr-10 text-[14.5px] leading-relaxed text-[#52525b]">
                {item.description}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
