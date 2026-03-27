import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { CartDrawer } from '@/components/cart/cart-drawer'

export default function ShopLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <CartDrawer />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page header skeleton */}
          <div className="mb-8">
            <div className="h-12 bg-muted rounded w-48 mb-4 animate-pulse" />
            <div className="h-6 bg-muted rounded w-96 max-w-full animate-pulse" />
          </div>

          {/* Search skeleton */}
          <div className="mb-8">
            <div className="h-12 bg-muted rounded max-w-md animate-pulse" />
          </div>

          {/* Products grid skeleton */}
          <div className="flex gap-12">
            {/* Sidebar skeleton */}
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
            
            {/* Products grid */}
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
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
