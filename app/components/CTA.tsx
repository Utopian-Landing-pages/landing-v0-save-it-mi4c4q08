import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PROJECT_URL } from '@/lib/constants'
import { Button } from '@/components/ui/button'

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary animate-gradient -z-10" />
      <div className="absolute inset-0 bg-background/5 -z-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground text-balance">
            {'Ready to Transform Your Knowledge Management?'}
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 leading-relaxed text-balance">
            {'Join hundreds of SMBs already saving time and preserving institutional knowledge with Save-it'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 group">
              <Link href={PROJECT_URL}>
                {'Get Started Today'}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          <p className="mt-8 text-sm text-primary-foreground/70">
            {'No credit card required • Free 14-day trial • Cancel anytime'}
          </p>
        </div>
      </div>
    </section>
  )
}
