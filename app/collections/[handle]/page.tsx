import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { ChevronRight } from 'lucide-react'
import { getCollections, getCollectionProducts } from '@/lib/shopify'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { ProductGrid } from '@/components/products/product-grid'
import { siteConfig } from '@/config/site'

interface CollectionPageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params
  const collections = await getCollections(100)
  const collection = collections.find(c => c.handle === handle)

  if (!collection) {
    return { title: `Collection Not Found | ${siteConfig.name}` }
  }

  return {
    title:       `${collection.title} | ${siteConfig.name}`,
    description: collection.description || `Shop the ${collection.title} collection at ${siteConfig.name}`,
    openGraph: {
      title:       collection.title,
      description: collection.description,
      images:      collection.image?.url ? [collection.image.url] : [],
    },
  }
}

async function CollectionProducts({ handle }: { handle: string }) {
  const products = await getCollectionProducts({
    collection: handle,
    limit: siteConfig.shop.productsPerPage,
  })
  return <ProductGrid products={products} />
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { handle } = await params
  const collections = await getCollections(100)
  const collection = collections.find(c => c.handle === handle)

  if (!collection) notFound()

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-20">

        {/* Hero */}
        <div className="relative h-[40vh] min-h-[300px] max-h-[500px] overflow-hidden">
          {collection.image?.url ? (
            <Image
              src={collection.image.url}
              alt={collection.image.altText || collection.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-secondary to-muted" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/30 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-6 pb-12 w-full">

              {/* Breadcrumbs */}
              <nav className="flex items-center text-sm text-white/80 mb-4">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight className="h-4 w-4 mx-2" />
                <Link href="/collections" className="hover:text-white transition-colors">
                  {siteConfig.collectionsPage.title}
                </Link>
                <ChevronRight className="h-4 w-4 mx-2" />
                <span className="text-white">{collection.title}</span>
              </nav>

              <h1 className="font-serif text-4xl lg:text-5xl font-medium text-white mb-2">
                {collection.title}
              </h1>
              {collection.description && (
                <p className="text-white/80 max-w-2xl">{collection.description}</p>
              )}
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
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
            <CollectionProducts handle={handle} />
          </Suspense>
        </div>

      </main>
      <SiteFooter />
    </div>
  )
}