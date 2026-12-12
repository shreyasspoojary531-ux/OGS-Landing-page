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
    <div className="mx-auto w-full max-w-[47.5rem] space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={item.title}
            className={`ogs-accordion-item px-5 py-4 md:px-6 md:py-5 ${isOpen ? 'is-open' : ''}`}
          >
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex flex-1 items-center gap-4 text-left"
              >
                <span className="ogs-accordion-num" aria-hidden="true">
                  {idx + 1}
                </span>
                <span className="text-[0.96875rem] font-medium tracking-[-0.015em] text-[#18181b] md:text-[1.03125rem]">
                  {item.title}
                </span>
              </button>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={isOpen ? `Collapse ${item.title}` : `Expand ${item.title}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={`ogs-accordion-toggle ${
                  isOpen ? 'ogs-accordion-toggle--open' : 'ogs-accordion-toggle--closed'
                }`}
              >
                <svg
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 2.8V11.2M2.8 7H11.2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className={`ogs-accordion-body ${isOpen ? 'is-open' : ''}`}>
              <div className="ogs-accordion-inner">
                <p className="pt-3 pl-12 pr-10 text-[0.90625rem] leading-relaxed text-[#52525b]">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
