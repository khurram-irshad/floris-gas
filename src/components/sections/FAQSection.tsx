"use client"

import { useState } from "react"
import Image from "next/image"
import { generalFaqs } from "@/data/faqs"
import "./FAQSection.css"

const faqData = generalFaqs.map((faq, index) => ({ id: index, ...faq }))

export default function FAQSection() {
  const [openItem, setOpenItem] = useState<number | null>(0)

  const toggleItem = (id: number) => {
    setOpenItem((prev) => (prev === id ? null : id))
  }

  return (
    <section className="faq-section">
      <div className="faq-background-container">
        <Image
          src="/faq.jpg"
          alt="FAQ Background"
          fill
          className="faq-background-image"
          priority
        />
        <div className="faq-overlay"></div>
        <div className="faq-bottom-blur"></div>
      </div>

      <div className="faq-container">
        <div className="faq-content">
          {/* Left Content */}
          <div className="faq-left">
            <h2 className="faq-title">Frequently Asked Questions:</h2>
            <p className="faq-description">
              Find answers to the most common questions about FloriGas propane
              service, including coverage, delivery, pricing, and how to get
              started.
            </p>
          </div>

          {/* Right Content - FAQ List */}
          <div className="faq-right">
            <div className="faq-list">
              {faqData.map((faq) => (
                <div
                  key={faq.id}
                  className={`faq-item ${openItem === faq.id ? "open" : ""}`}
                >
                  <button
                    className="faq-question"
                    onClick={() => toggleItem(faq.id)}
                  >
                    <span className="faq-question-text">{faq.question}</span>
                    <span className="faq-icon">
                      <Image
                        src={
                          openItem === faq.id
                            ? "/faq-up-arrow.png"
                            : "/faq-down-arrow.png"
                        }
                        alt={openItem === faq.id ? "Collapse" : "Expand"}
                        width={16}
                        height={16}
                        className="faq-arrow-icon"
                      />
                    </span>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
