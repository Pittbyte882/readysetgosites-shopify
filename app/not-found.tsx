import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'

export default function NotFound() {
  const { notFound } = siteConfig

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-20 flex items-center justify-center">
        <div className="text-center px-6 py-20">
          <span className="font-serif text-8xl lg:text-9xl text-muted-foreground/20 block mb-8">
            404
          </span>
          <h1 className="font-serif text-3xl lg:text-4xl font-medium mb-4">
            {notFound.headline}
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            {notFound.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild>
              <Link href={notFound.primaryCta.href}>
                {notFound.primaryCta.text}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={notFound.secondaryCta.href}>
                {notFound.secondaryCta.text}
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}