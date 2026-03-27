import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/config/site'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Newsletter */}
        <div className="border-b border-primary-foreground/10 pb-12 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl lg:text-3xl font-medium mb-2">
                {siteConfig.footer.newsletter.headline}
              </h3>
              <p className="text-primary-foreground/70 text-sm lg:text-base max-w-md">
                {siteConfig.footer.newsletter.description}
              </p>
            </div>
            <form className="flex gap-3 max-w-md lg:ml-auto">
              <Input
                type="email"
                placeholder={siteConfig.footer.newsletter.placeholder}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/40"
              />
              <Button variant="secondary" size="icon" className="shrink-0">
                <ArrowRight className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
          </div>
        </div>

        {/* Nav grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {Object.values(siteConfig.nav.footer).map((section) => (
            <div key={section.title}>
              <h4 className="font-medium text-sm uppercase tracking-wider mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link href="/" className="font-serif text-xl tracking-tight">
            {siteConfig.name}
          </Link>
          <p className="text-xs text-primary-foreground/50">
            {new Date().getFullYear()} {siteConfig.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}