import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getProducts, getCollections } from '@/lib/shopify'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { ProductCard } from '@/components/products/product-card'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'

async function FeaturedProducts() {
  const products = await getProducts({
    first:   siteConfig.featuredProducts.count,
    sortKey: 'BEST_SELLING',
  })

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 4} />
      ))}
    </div>
  )
}

async function CollectionsGrid() {
  const collections = await getCollections(siteConfig.collections.count)
  if (collections.length === 0) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {collections.slice(0, siteConfig.collections.count).map((collection, index) => (
        <Link
          key={collection.id}
          href={`/collections/${collection.handle}`}
          className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"
        >
          {collection.image?.url ? (
            <Image
              src={collection.image.url}
              alt={collection.image.altText || collection.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={index < 2}
            />
          ) : (
            // Use fallback image from siteConfig when collection has no image
            <Image
              src={siteConfig.collections.fallbackImages[index % siteConfig.collections.fallbackImages.length].src}
              alt={siteConfig.collections.fallbackImages[index % siteConfig.collections.fallbackImages.length].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
            <h3 className="font-serif text-xl lg:text-2xl font-medium text-white mb-2">
              {collection.title}
            </h3>
            <p className="text-sm text-white/80 line-clamp-2 mb-4 max-w-sm">
              {collection.description || 'Explore our curated selection'}
            </p>
            <span className="inline-flex items-center text-sm text-white font-medium group-hover:underline">
              {siteConfig.collectionsPage.ctaText}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default function HomePage() {
  const { hero, featuredProducts, brandStory, collections, ctaBanner, features } = siteConfig

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-16">

        {/* ── Hero ── */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <p className="text-sm uppercase tracking-[0.2em] text-white/70 mb-6">
              {hero.eyebrow}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.1] text-balance mb-6 text-white">
              {hero.headline}
            </h1>
            <p className="text-lg text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
              {hero.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="min-w-[180px]">
                <Link href={hero.primaryCta.href}>
                  {hero.primaryCta.text}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-w-[180px] bg-white text-foreground border-white hover:bg-white/90 hover:text-foreground">
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.text}
              </Link>
            </Button>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1 h-3 bg-white/40 rounded-full animate-bounce" />
            </div>
          </div>
        </section>

        {/* ── Featured Products ── */}
        <section className="py-20 lg:py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-2">
                  {featuredProducts.title}
                </h2>
                <p className="text-muted-foreground">{featuredProducts.subtitle}</p>
              </div>
              <Link href="/shop" className="text-sm font-medium inline-flex items-center hover:underline">
                {featuredProducts.linkText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <Suspense fallback={
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[3/4] bg-muted rounded-lg mb-4" />
                    <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                  </div>
                ))}
              </div>
            }>
              <FeaturedProducts />
            </Suspense>
          </div>
        </section>

        {/* ── Brand Story ── */}
        <section className="py-20 lg:py-28 bg-secondary">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
                <img
                  src={brandStory.image}
                  alt={brandStory.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  {brandStory.eyebrow}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-6 text-balance">
                  {brandStory.headline}
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {brandStory.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <Button asChild variant="outline" className="mt-8">
                  <Link href={brandStory.cta.href}>
                    {brandStory.cta.text}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Collections ── */}
        <section className="py-20 lg:py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-2">
                  {collections.title}
                </h2>
                <p className="text-muted-foreground">{collections.subtitle}</p>
              </div>
              <Link href="/collections" className="text-sm font-medium inline-flex items-center hover:underline">
                {collections.linkText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <Suspense fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse aspect-[4/3] bg-muted rounded-xl" />
                ))}
              </div>
            }>
              <CollectionsGrid />
            </Suspense>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="py-16 border-t border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {features.map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary mb-4">
                    <feature.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-medium text-sm lg:text-base mb-1">{feature.title}</h3>
                  <p className="text-xs lg:text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="bg-primary text-primary-foreground py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl lg:text-5xl font-medium mb-6 text-balance">
              {ctaBanner.headline}
            </h2>
            <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto mb-10">
              {ctaBanner.description}
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href={ctaBanner.cta.href}>
                {ctaBanner.cta.text}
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