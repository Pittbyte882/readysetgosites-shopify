import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getCollections } from '@/lib/shopify'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { siteConfig } from '@/config/site'

export const metadata = {
  title: `Collections | ${siteConfig.name}`,
  description: siteConfig.collectionsPage.description,
}

async function CollectionsGrid() {
  const collections = await getCollections(20)

  if (collections.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">No collections available.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {collections.map((collection, index) => (
        <Link
          key={collection.id}
          href={`/collections/${collection.handle}`}
          className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted"
        >
          {collection.image?.url ? (
            <Image
              src={collection.image.url}
              alt={collection.image.altText || collection.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              priority={index < 3}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted-foreground/10" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
            <h2 className="font-serif text-2xl lg:text-3xl font-medium text-white mb-2">
              {collection.title}
            </h2>
            {collection.description && (
              <p className="text-sm text-white/80 line-clamp-2 mb-4 max-w-sm">
                {collection.description}
              </p>
            )}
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

export default function CollectionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page header */}
          <div className="mb-12">
            <h1 className="font-serif text-4xl lg:text-5xl font-medium mb-4">
              {siteConfig.collectionsPage.title}
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              {siteConfig.collectionsPage.description}
            </p>
          </div>

          <Suspense fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[4/5] bg-muted rounded-2xl animate-pulse" />
              ))}
            </div>
          }>
            <CollectionsGrid />
          </Suspense>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
