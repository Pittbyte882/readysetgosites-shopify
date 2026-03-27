'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Plus } from 'lucide-react'
import { Product } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/shopify/utils'
import { useCart } from '@/components/cart/cart-context'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  priority?: boolean
  className?: string
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const { addItem } = useCart()
  const image = product.images.edges[0]?.node
  const price = product.priceRange.minVariantPrice
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice
  const hasDiscount = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount)
  
  // Get the first available variant
  const firstVariant = product.variants[0]

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (firstVariant && product.availableForSale) {
      addItem(firstVariant, product)
    }
  }

  return (
    <article className={cn('group relative', className)}>
      <Link href={`/product/${product.handle}`} className="block">
        {/* Image container */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted mb-4">
          {image?.url ? (
            <Image
              src={image.url}
              alt={image.altText || product.title}
              fill
              priority={priority}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <ShoppingBag className="h-12 w-12 text-muted-foreground/30" />
            </div>
          )}
          
          {/* Out of stock overlay */}
          {!product.availableForSale && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
              <span className="text-sm font-medium text-foreground/80 bg-background/80 px-3 py-1 rounded">
                Sold Out
              </span>
            </div>
          )}

          {/* Quick add button */}
          {product.availableForSale && (
            <button
              onClick={handleQuickAdd}
              className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm text-foreground p-3 rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-background"
              aria-label={`Add ${product.title} to cart`}
            >
              <Plus className="h-4 w-4" />
            </button>
          )}

          {/* Sale badge */}
          {hasDiscount && product.availableForSale && (
            <div className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
              Sale
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="space-y-1">
          {product.productType && (
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              {product.productType}
            </p>
          )}
          <h3 className="font-medium text-sm lg:text-base leading-tight group-hover:underline">
            {product.title}
          </h3>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium">
              {formatPrice(price.amount, price.currencyCode)}
            </p>
            {hasDiscount && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}
