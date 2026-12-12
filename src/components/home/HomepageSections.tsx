import Link from 'next/link'
import React from 'react'

import { EcosystemShowcase } from '@/components/home/EcosystemShowcase'
import { ObjectivesAccordion } from '@/components/home/ObjectivesAccordion'
import CurvedLoop from '@/components/ui/CurvedLoop'
import { Reveal } from '@/components/ui/Reveal'
import { ScrollBox } from '@/components/ui/ScrollBox'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import SplitText from '@/components/ui/SplitText'
import type { CopyDeck } from '@/lib/copy'

type HomepageSectionsProps = {
  copy: CopyDeck
}

const FAQ_ITEMS = [
  {
    title: 'What does OGS Softwares build?',
    description:
      'OGS Softwares is a diversified technology company building across gaming and game development, applications and business software, and AI and emerging technologies.',
  },
  {
    title: "What is OGS Softwares' primary current focus?",
    description:
      'Gaming and game development are our primary current operational focus, targeting 50+ gaming projects by 31 March 2027 (FY 2026–27).',
  },
  {
    title: 'Do you build applications and software for businesses?',
    description:
      'Yes. Alongside gaming, we develop applications, business tools, customised software and digital solutions for startups, established companies, core industries and specialised niche sectors.',
  },
  {
    title: 'How are products designed for different audiences?',
    description:
      'Each product is built for its intended users and age groups, with appropriate usability, accessibility and safeguards across consumer, gaming and business solutions.',
  },
  {
    title: 'How can we contact OGS Softwares?',
    description:
      'You can submit an enquiry through our Contact page, email ogssoftwares@gmail.com, or reach our primary 24/7 contact number at +91 76195 36983.',
  },
] as const

export function HomepageSections({ copy }: HomepageSectionsProps) {
  const introBody = copy['Homepage'] || ''
  const whatWeBuildIntro =
    copy['What We Build Intro'] ||
    'Our current work is focused on three broad areas, with room to expand into new technologies and industries as opportunities develop.'
  const gamingCopy = copy['Gaming and Game Development'] || ''
  const softwareCopy = copy['Applications and Business Software'] || ''
  const aiCopy = copy['AI and Emerging Technologies'] || ''
  const closingCopy =
    copy['Closing CTA Copy'] ||
    'Whether you are exploring a product idea, looking for a technology solution or interested in collaborating, connect with OGS Softwares.'

  return (
    <>
      {/* 1. What We Build — 3 sculpted porcelain cards */}
      <section id="what-we-build" className="mx-auto w-full max-w-[72rem] px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="ogs-badge">
              <span className="ogs-badge-pill">
                <span className="ogs-badge-dot" aria-hidden="true" />
                <span>What We Build</span>
              </span>
              <span className="ogs-badge-text">Three core focus areas</span>
            </div>

            <ScrollReveal
              as="h2"
              mode="enter"
              effect="rise"
              splitBy="words"
              duration={0.6}
              stagger={0.045}
              baseOpacity={0}
              baseRotation={0}
              blurStrength={3}
              containerClassName="mt-6 max-w-[48.75rem]"
              textClassName="text-[clamp(2rem,4.3vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.04em] text-[#18181b]"
            >
              One Technology Ecosystem. Multiple Possibilities.
            </ScrollReveal>
            <SplitText
              tag="p"
              text={whatWeBuildIntro}
              effect="fade"
              splitType="words"
              delay={18}
              duration={0.65}
              rootMargin="-40px"
              textAlign="center"
              className="mt-4 max-w-[36.25rem] text-[0.96875rem] leading-relaxed text-[#52525b]"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <ScrollBox delay={0} className="h-full">
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="ogs-icon-bevel" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 3.2L11.4 7.6L15.8 9L11.4 10.4L10 14.8L8.6 10.4L4.2 9L8.6 7.6L10 3.2Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="15" cy="4.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <h3 className="mt-7 text-[1.125rem] font-medium tracking-[-0.02em] text-[#18181b]">
                Gaming and Game Development
              </h3>
              <p className="mt-2.5 text-[0.90625rem] leading-[1.6] text-[#52525b]">{gamingCopy}</p>
            </div>
          </ScrollBox>

          <ScrollBox delay={0.1} className="h-full">
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="ogs-icon-bevel" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.5 13.5L8 9L11 12L16.5 6.5M16.5 6.5H12.5M16.5 6.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-7 text-[1.125rem] font-medium tracking-[-0.02em] text-[#18181b]">
                Applications and Business Software
              </h3>
              <p className="mt-2.5 text-[0.90625rem] leading-[1.6] text-[#52525b]">{softwareCopy}</p>
            </div>
          </ScrollBox>

          <ScrollBox delay={0.2} className="h-full">
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="ogs-icon-bevel" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 3L15.5 5.4V9.8C15.5 13.2 13.1 16 10 17C6.9 16 4.5 13.2 4.5 9.8V5.4L10 3Z"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.8 10L9.4 11.6L12.6 8.4"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-7 text-[1.125rem] font-medium tracking-[-0.02em] text-[#18181b]">
                AI and Emerging Technologies
              </h3>
              <p className="mt-2.5 text-[0.90625rem] leading-[1.6] text-[#52525b]">{aiCopy}</p>
            </div>
          </ScrollBox>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[90rem] px-2 text-[#18181b]/85">
        <CurvedLoop
          marqueeText="OGS SOFTWARES"
          shape="arc"
          speed={2}
          curveAmount={160}
          direction="right"
          fontSize={96}
          fontWeight={700}
          letterSpacing={0}
          separator="✦"
          separatorColor="#0a45ff"
          outline={false}
          scrollBoost={0}
          edgeFade={0.25}
          interactive={true}
          pauseOnHover
        />
      </div>

      {/* 2. Company Introduction */}
      <section id="introduction" className="mx-auto w-full max-w-[72rem] px-4 py-16 md:px-6 md:py-24">
        <ScrollBox y={44} scale={0.96} duration={0.9}>
          <div className="ogs-surface-card p-8 md:p-12">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <div className="ogs-badge">
                <span className="ogs-badge-pill">
                  <span className="ogs-badge-dot" aria-hidden="true" />
                  <span>About OGS</span>
                </span>
                <span className="ogs-badge-text">Company overview</span>
              </div>
              <ScrollReveal
                mode="scrub"
                effect="fade"
                splitBy="words"
                highlightColor="#3b55e6"
                baseOpacity={0.2}
                baseRotation={0}
                blurStrength={3}
                stagger={0.05}
                smoothing={0.12}
                wordAnimationEnd="center 58%"
                textClassName="text-2xl font-medium leading-[1.18] tracking-[-0.03em] text-[#18181b] md:text-3xl"
              >
                Technology Built Around People, Possibilities and Progress.
              </ScrollReveal>
            </div>
            <div className="md:col-span-7">
              <p className="whitespace-pre-line text-[0.9375rem] leading-[1.7] text-[#52525b]">
                {introBody}
              </p>
            </div>
          </div>
        </div>
        </ScrollBox>
      </section>

      {/* 3. Scroll-Dealt Interactive Ecosystem Cards */}
      <EcosystemShowcase />

      {/* 4. FAQ */}
      <section id="faq" className="mx-auto w-full max-w-[72rem] px-4 py-16 md:px-6 md:py-28">
        <div className="flex flex-col items-center text-center">
          <div className="ogs-badge">
            <span className="ogs-badge-pill">
              <span className="ogs-badge-dot" aria-hidden="true" />
              <span>FAQ</span>
            </span>
            <span className="ogs-badge-text">Frequently asked questions</span>
          </div>
          <ScrollReveal
            as="h2"
            mode="enter"
            effect="rise"
            splitBy="words"
            duration={0.6}
            stagger={0.05}
            baseOpacity={0}
            baseRotation={0}
            blurStrength={3}
            containerClassName="mt-6 max-w-[46.25rem]"
            textClassName="text-[clamp(2rem,4.3vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.04em] text-[#18181b]"
          >
            Questions, answered.
          </ScrollReveal>
        </div>

        <ScrollBox y={32} duration={0.85}>
          <div className="mt-12">
            <ObjectivesAccordion items={FAQ_ITEMS} />
          </div>
        </ScrollBox>

        <Reveal delayMs={100}>
          <div className="mt-10 flex flex-col items-center gap-2 text-center">
            <SplitText
              tag="p"
              text="Have any other questions?"
              effect="rise"
              splitType="words"
              delay={25}
              duration={0.6}
              rootMargin="-30px"
              textAlign="center"
              className="text-[0.90625rem] text-[#52525b]"
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-[#18181b] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#4663ff]"
            >
              <span>Contact us</span>
              <span className="ogs-circle-arrow" aria-hidden="true">
                <svg className="h-3 w-3" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 7H11.5M8 3.5L11.5 7L8 10.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 5. Grid-Framed Closing CTA */}
      <section id="connect" className="ogs-closing-band">
        <div className="ogs-closing-grid" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-[47.5rem] flex-col items-center text-center">
          <ScrollReveal
            as="h2"
            mode="enter"
            effect="rise"
            splitBy="words"
            duration={0.6}
            stagger={0.045}
            baseOpacity={0}
            baseRotation={0}
            blurStrength={3}
            textClassName="text-[clamp(2rem,4.3vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.04em] text-[#18181b]"
          >
            Ideas Become Possibilities When We Build Together.
          </ScrollReveal>
          <ScrollBox delay={0.12} y={28} duration={0.8}>
            <SplitText
              tag="p"
              text={closingCopy}
              effect="fade"
              splitType="words"
              delay={18}
              duration={0.65}
              rootMargin="-40px"
              textAlign="center"
              className="mt-4 max-w-[31.25rem] text-[0.96875rem] leading-relaxed text-[#52525b]"
            />
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
              <Link href="/contact" className="ogs-btn-dark">
                <span>Get in Touch</span>
                <svg className="ogs-btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="/about" className="ogs-btn-light">
                About OGS Softwares
              </Link>
            </div>
          </ScrollBox>
        </div>
      </section>
    </>
  )
}
