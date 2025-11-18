import Image from 'next/image'
import { Brain, BookOpen, MessageSquareText, UserPlus, Archive } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  image: string
}

const features: Feature[] = [
  {
    icon: Brain,
    title: 'AI-Powered Knowledge Hub',
    description: 'Automatically collects, organizes, and transforms all company knowledge from various sources into actionable formats.',
    image: '/placeholder.svg?height=300&width=400'
  },
  {
    icon: BookOpen,
    title: 'Auto-Generated SOPs & Training',
    description: 'Instantly creates clear Standard Operating Procedures, training documents, FAQs, and short video tutorials.',
    image: '/placeholder.svg?height=300&width=400'
  },
  {
    icon: MessageSquareText,
    title: 'Instant Answers & Chat',
    description: 'Employees get immediate answers via intuitive search or an AI-powered chat interface, boosting productivity.',
    image: '/placeholder.svg?height=300&width=400'
  },
  {
    icon: UserPlus,
    title: 'Streamlined Onboarding',
    description: 'Reduce new hire onboarding time by 50-70% with readily available, comprehensive company knowledge.',
    image: '/placeholder.svg?height=300&width=400'
  },
  {
    icon: Archive,
    title: 'Preserve Institutional Knowledge',
    description: 'Ensure 100% knowledge retention, preventing loss and ensuring business continuity regardless of staff transitions.',
    image: '/placeholder.svg?height=300&width=400'
  }
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            {'Powerful Features for SMBs'}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {'Everything you need to capture, organize, and share company knowledge effortlessly'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group bg-card rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-balance">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
