import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'

export const metadata = {
  title:       `About | ${siteConfig.name}`,
  description: siteConfig.about.hero.description,
}

export default function AboutPage() {
  const { hero, story, values, stats, cta } = siteConfig.about

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-20">

        {/* Hero */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
                {hero.eyebrow}
              </p>
              <h1 className="font-serif text-4xl lg:text-6xl font-medium leading-tight mb-6 text-balance">
                {hero.headline}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {hero.description}
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 lg:py-28 bg-secondary">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-6">
                  {story.headline}
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {story.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-4">
                {values.title}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {values.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.items.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary mb-4">
                    <value.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-medium text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 border-y border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-serif text-4xl lg:text-5xl font-medium mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-4">
              {cta.headline}
            </h2>
            <p className="text-muted-foreground mb-8">{cta.description}</p>
            <Button asChild size="lg">
              <Link href={cta.button.href}>
                {cta.button.text}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>
  )
}