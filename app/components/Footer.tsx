'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PROJECT_NAME, PROJECT_URL } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Footer() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log('Newsletter signup:', email)
    setEmail('')
  }

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4">{PROJECT_NAME}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {'AI-powered knowledge management for modern SMBs'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{'Quick Links'}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {'Features'}
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {'Pricing'}
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {'FAQ'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">{'Resources'}</h4>
            <ul className="space-y-2">
              <li>
                <Link href={PROJECT_URL} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {'Documentation'}
                </Link>
              </li>
              <li>
                <Link href={PROJECT_URL} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {'Support'}
                </Link>
              </li>
              <li>
                <Link href={PROJECT_URL} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {'Contact'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">{'Stay Updated'}</h4>
            <form onSubmit={handleSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="text-sm"
              />
              <Button type="submit" size="sm" className="w-full">
                {'Subscribe'}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {'© 2025 Save-it. All rights reserved.'}
          </p>
          <div className="flex gap-6">
            <Link href={PROJECT_URL} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {'Privacy Policy'}
            </Link>
            <Link href={PROJECT_URL} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {'Terms of Service'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
