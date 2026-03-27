import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import { ChevronRight, Truck, RefreshCw, Shield } from 'lucide-react'
import { getProduct, getProducts } from '@/lib/shopify'
import { formatPrice } from '@/lib/shopify/utils'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { ProductGallery } from '@/components/products/product-gallery'
import { VariantSelector } from '@/components/products/variant-selector'
import { AddToCart } from '@/components/cart/add-to-cart'
import { ProductCard } from '@/components/products/product-card'
import { siteConfig } from '@/config/site'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface ProductPageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) {
    return { title: `Product Not Found | ${siteConfig.name}` }
  }

  return {
    title:       `${product.title} | ${siteConfig.name}`,
    description: product.description || `Shop ${product.title} at ${siteConfig.name}`,
    openGraph: {
      title:       product.title,
      description: product.description,
      images:      product.images.edges[0]?.node.url ? [product.images.edges[0].node.url] : [],
    },
  }
}

async function RelatedProducts({ currentHandle }: { currentHandle: string }) {
  const products = await getProducts({ first: 5, sortKey: 'BEST_SELLING' })
  const related = products.filter(p => p.handle !== currentHandle).slice(0, 4)
  if (related.length === 0) return null

  return (
    <section className="border-t border-border py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-2xl lg:text-3xl font-medium mb-8">
          {siteConfig.product.relatedTitle}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

const featureIcons = [Truck, RefreshCw, Shield]

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) notFound()

  const price = product.priceRange.minVariantPrice
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice
  const hasDiscount = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount)
  const { accordion, shippingFeatures, breadcrumbShop } = siteConfig.product

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-20">

        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4 mx-2" />
            <Link href="/shop" className="hover:text-foreground transition-colors">
              {breadcrumbShop}
            </Link>
            <ChevronRight className="h-4 w-4 mx-2" />
            <span className="text-foreground truncate">{product.title}</span>
          </nav>
        </div>

        {/* Product details */}
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

            {/* Gallery */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <ProductGallery images={product.images.edges} productTitle={product.title} />
            </div>

            {/* Info */}
            <div>
              {product.productType && (
                <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  {product.productType}
                </p>
              )}

              <h1 className="font-serif text-3xl lg:text-4xl font-medium mb-4 text-balance">
                {product.title}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-medium">
                  {formatPrice(price.amount, price.currencyCode)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                    </span>
                    <span className="bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                      Sale
                    </span>
                  </>
                )}
              </div>

              {product.description && (
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {product.description.slice(0, 200)}
                  {product.description.length > 200 && '...'}
                </p>
              )}

              <div className="mb-8">
                <Suspense fallback={<div className="h-20 bg-muted rounded animate-pulse" />}>
                  <VariantSelector product={product} />
                </Suspense>
              </div>

              <div className="mb-8">
                <Suspense fallback={<div className="h-12 bg-muted rounded animate-pulse" />}>
                  <AddToCart product={product} />
                </Suspense>
              </div>

              {/* Shipping features */}
              <div className="border-t border-b border-border py-6 mb-8">
                <div className="grid gap-4">
                  {shippingFeatures.map((feature, i) => {
                    const Icon = featureIcons[i % featureIcons.length]
                    return (
                      <div key={feature.text} className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm">{feature.text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Accordion */}
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="description">
                  <AccordionTrigger className="text-sm font-medium">
                    {accordion.descriptionTitle}
                  </AccordionTrigger>
                  <AccordionContent>
                    {product.descriptionHtml ? (
                      <div
                        className="prose prose-sm max-w-none text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {product.description || 'No description available.'}
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="shipping">
                  <AccordionTrigger className="text-sm font-medium">
                    {accordion.shippingTitle}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {accordion.shippingBody}
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="care">
                  <AccordionTrigger className="text-sm font-medium">
                    {accordion.careTitle}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {accordion.careBody}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        <Suspense fallback={null}>
          <RelatedProducts currentHandle={handle} />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  )
}