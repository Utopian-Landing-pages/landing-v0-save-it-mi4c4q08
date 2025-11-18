'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'

interface Testimonial {
  name: string
  role: string
  quote: string
  image: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Emily R.',
    role: 'HR Manager at Innovate Solutions',
    quote: "Save-it transformed our onboarding process. New hires are productive in half the time, and our HR team has been freed up from answering repetitive questions. It's truly a game-changer for knowledge management!",
    image: '/placeholder.svg?height=300&width=300',
    rating: 5
  },
  {
    name: 'Mark T.',
    role: 'Operations Director at Global Logistics Co.',
    quote: "Before Save-it, our SOPs were scattered and outdated. Now, everything is centralized, current, and accessible instantly. The AI-generated video tutorials are a massive plus for our diverse workforce.",
    image: '/placeholder.svg?height=300&width=300',
    rating: 5
  },
  {
    name: 'Sarah K.',
    role: 'Marketing Lead at Creative Digital Agency',
    quote: "We used to lose so much time trying to find past project details or campaign strategies. Save-it's chat function gives us instant answers, allowing us to focus on client work instead of internal searches. Highly recommend!",
    image: '/placeholder.svg?height=300&width=300',
    rating: 5
  },
  {
    name: 'David L.',
    role: 'CEO at Tech Startup Hub',
    quote: "As a fast-growing startup, knowledge retention was a huge concern. Save-it gave us peace of mind, ensuring all our institutional knowledge is captured and organized, even with high turnover.",
    image: '/placeholder.svg?height=300&width=300',
    rating: 5
  },
  {
    name: 'Jessica M.',
    role: 'Training Coordinator at Professional Services Group',
    quote: "The ability to automatically generate comprehensive training documents and FAQs from our internal communications is invaluable. Our training costs have dropped, and employee understanding has soared.",
    image: '/placeholder.svg?height=300&width=300',
    rating: 5
  },
  {
    name: 'Alex P.',
    role: 'Team Lead at E-commerce Innovators',
    quote: "No more 'where do I find X?' questions! Save-it has made our team incredibly efficient. The knowledge hub is easy to use, and the AI is surprisingly good at understanding complex queries.",
    image: '/placeholder.svg?height=300&width=300',
    rating: 5
  }
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            {'Loved by SMBs Everywhere'}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {'See what our customers have to say about Save-it'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                  <Image
                    src={currentTestimonial.image || "/placeholder.svg"}
                    alt={currentTestimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex gap-1 mb-4 justify-center md:justify-start">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg md:text-xl mb-6 leading-relaxed text-balance">
                  {`"${currentTestimonial.quote}"`}
                </p>
                <div>
                  <p className="font-semibold text-lg">{currentTestimonial.name}</p>
                  <p className="text-muted-foreground">{currentTestimonial.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
