import { Suspense } from 'react'
import { getProducts } from '@/lib/shopify'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { ProductFilters } from '@/components/products/product-filters'
import { ProductSearch } from '@/components/products/product-search'
import { ProductGrid } from '@/components/products/product-grid'
import { ProductSortKey } from '@/lib/shopify/types'
import { siteConfig } from '@/config/site'

export const metadata = {
  title:       `Shop | ${siteConfig.name}`,
  description: siteConfig.shop.description,
}

interface ShopPageProps {
  searchParams: Promise<{
    sort?: string
    type?: string
    price?: string
    q?: string
  }>
}

function getSortKey(sort: string | undefined): { sortKey: ProductSortKey; reverse: boolean } {
  switch (sort) {
    case 'best-selling': return { sortKey: 'BEST_SELLING', reverse: false }
    case 'price-asc':    return { sortKey: 'PRICE',        reverse: false }
    case 'price-desc':   return { sortKey: 'PRICE',        reverse: true  }
    case 'newest':       return { sortKey: 'CREATED_AT',   reverse: true  }
    default:             return { sortKey: 'RELEVANCE',    reverse: false }
  }
}

async function Products({ sort, type, price, query }: {
  sort?: string
  type?: string
  price?: string
  query?: string
}) {
  const { sortKey, reverse } = getSortKey(sort)

  let products = await getProducts({
    first:   siteConfig.shop.productsPerPage,
    sortKey,
    reverse,
    query:   query || undefined,
  })

  if (type) {
    products = products.filter(p =>
      p.productType?.toLowerCase() === type.toLowerCase()
    )
  }

  if (price) {
    const [min, max] = price.split('-').map(v => v ? parseFloat(v) : null)
    products = products.filter(p => {
      const productPrice = parseFloat(p.priceRange.minVariantPrice.amount)
      if (min !== null && productPrice < min) return false
      if (max !== null && productPrice > max) return false
      return true
    })
  }

  const allProducts = await getProducts({ first: 100 })
  const productTypes = [...new Set(
    allProducts.map(p => p.productType).filter((t): t is string => !!t)
  )].sort()

  return (
    <div className="flex gap-12">
      <ProductFilters productTypes={productTypes} totalProducts={products.length} />
      <div className="flex-1 min-w-0">
        <div className="hidden lg:flex items-center justify-between mb-6 pb-6 border-b border-border">
          <p className="text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>
        <ProductGrid products={products} />
      </div>
    </div>
  )
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-8">
            <h1 className="font-serif text-4xl lg:text-5xl font-medium mb-4">
              {siteConfig.shop.title}
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              {siteConfig.shop.description}
            </p>
          </div>

          <div className="mb-8">
            <ProductSearch className="max-w-md" />
          </div>

          <Suspense fallback={
            <div className="flex gap-12">
              <div className="hidden lg:block w-64 flex-shrink-0">
                <div className="space-y-4">
                  <div className="h-6 bg-muted rounded w-20 animate-pulse" />
                  <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-4 bg-muted rounded w-full animate-pulse" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="aspect-[3/4] bg-muted rounded-lg mb-4" />
                      <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-4 bg-muted rounded w-1/2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }>
            <Products
              sort={params.sort}
              type={params.type}
              price={params.price}
              query={params.q}
            />
          </Suspense>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}