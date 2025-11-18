'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'What kind of company knowledge can Save-it process?',
    answer: 'Save-it can ingest unstructured data from internal communications (Slack, Teams, email), stored documents (Google Drive, SharePoint), and even voice notes from meetings or customer calls.'
  },
  {
    question: 'How does Save-it reduce employee onboarding time?',
    answer: 'By automatically transforming all company knowledge into clear SOPs, training documents, and FAQs, new hires have instant access to essential information, significantly speeding up their ramp-up time.'
  },
  {
    question: 'Is Save-it suitable for small businesses?',
    answer: 'Yes, Save-it is designed specifically for Small and Medium Businesses (SMBs) with 50-500 employees, particularly those experiencing growth or high turnover.'
  },
  {
    question: 'How does Save-it ensure knowledge retention?',
    answer: 'The platform centralizes all institutional knowledge, converting it into easily accessible and searchable formats, ensuring that valuable information is preserved and available even when staff transitions occur.'
  }
]

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            {'Frequently Asked Questions'}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {'Everything you need to know about Save-it'}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 border-none shadow-sm"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
