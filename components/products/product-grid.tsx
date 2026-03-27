import { Product } from '@/lib/shopify/types'
import { ProductCard } from './product-card'
import { cn } from '@/lib/utils'

interface ProductGridProps {
  products: Product[]
  className?: string
}

export function ProductGrid({ products, className }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <span className="text-2xl text-muted-foreground">?</span>
        </div>
        <h3 className="font-serif text-xl font-medium mb-2">No products found</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          Try adjusting your filters or search terms to find what you're looking for.
        </p>
      </div>
    )
  }

  return (
    <div className={cn(
      'grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8',
      className
    )}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < 6}
        />
      ))}
    </div>
  )
}
