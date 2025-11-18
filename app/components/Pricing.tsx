import Link from 'next/link'
import { Check } from 'lucide-react'
import { PROJECT_URL } from '@/lib/constants'
import { Button } from '@/components/ui/button'

interface PricingTier {
  name: string
  price: string
  features: string[]
  cta: string
  popular: boolean
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$149',
    features: [
      'Up to 50 users',
      'Basic features',
      'Email support',
      'Knowledge hub access',
      'Search functionality'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Growth',
    price: '$499',
    features: [
      'Up to 250 users',
      'Advanced features',
      'Auto-video generation',
      'Priority support',
      'Custom integrations',
      'Advanced analytics'
    ],
    cta: 'Go Growth',
    popular: true
  },
  {
    name: 'Premium',
    price: 'Custom',
    features: [
      '250+ users',
      'Enterprise-grade integrations',
      'Dedicated account management',
      'Custom training',
      'SLA guarantee',
      'White-label options'
    ],
    cta: 'Contact Sales',
    popular: false
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            {'Simple, Transparent Pricing'}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {'Choose the plan that fits your business needs'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-8 shadow-sm transition-all duration-300 hover:shadow-xl ${
                tier.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  {'Most Popular'}
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.price !== 'Custom' && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="w-full"
                variant={tier.popular ? 'default' : 'outline'}
              >
                <Link href={PROJECT_URL}>{tier.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
