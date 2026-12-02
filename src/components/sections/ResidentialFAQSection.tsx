"use client"

import { useState } from "react"
import Image from "next/image"
import { residentialFaqs } from "@/data/faqs"
import type { FaqEntry } from "@/lib/schema"
import "./ResidentialFAQSection.css"

interface ResidentialFAQSectionProps {
  /** Defaults to the residential set; pass a different set per page so the
   *  rendered questions always match that page's FAQPage JSON-LD. */
  faqs?: FaqEntry[]
  title?: string
  description?: string
}

export default function ResidentialFAQSection({
  faqs = residentialFaqs,
  title = "Frequently Asked Questions:",
  description = "Find answers to the most common questions about FloriGas propane service, including coverage, pricing, and how to get started.",
}: ResidentialFAQSectionProps) {
  const faqData = faqs.map((faq, index) => ({ id: index, ...faq }))
  const [openItem, setOpenItem] = useState<number | null>(0)

  const toggleItem = (id: number) => {
    setOpenItem((prev) => (prev === id ? null : id))
  }

  return (
    <section className="residential-faq-section">
      <div className="residential-faq-container">
        <div className="residential-faq-header">
          <h2 className="residential-faq-title">{title}</h2>
          <p className="residential-faq-description">{description}</p>
        </div>

        <div className="residential-faq-list">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className={`residential-faq-item ${
                openItem === faq.id ? "open" : ""
              }`}
            >
              <button
                className="residential-faq-question"
                onClick={() => toggleItem(faq.id)}
              >
                <span className="residential-faq-question-text">
                  {faq.question}
                </span>
                <span className="residential-faq-icon">
                  <Image
                    src={
                      openItem === faq.id
                        ? "/faq-up-arrow.png"
                        : "/faq-down-arrow.png"
                    }
                    alt={openItem === faq.id ? "Collapse" : "Expand"}
                    width={16}
                    height={16}
                    className="residential-faq-arrow-icon"
                  />
                </span>
              </button>
              <div className="residential-faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
