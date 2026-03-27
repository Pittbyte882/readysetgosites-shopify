'use client'

import { useTransition } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import { Product, ProductVariant } from '@/lib/shopify/types'
import { useCart } from './cart-context'
import { useSelectedVariant } from '@/components/products/variant-selector'
import { Button, ButtonProps } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

interface AddToCartProps extends Omit<ButtonProps, 'onClick'> {
  product: Product
  showIcon?: boolean
}

export function AddToCart({ 
  product, 
  showIcon = true,
  className,
  ...props 
}: AddToCartProps) {
  const { addItem } = useCart()
  const selectedVariant = useSelectedVariant(product)
  const [isPending, startTransition] = useTransition()

  const isAvailable = product.availableForSale && selectedVariant?.availableForSale

  const handleAddToCart = () => {
    if (!selectedVariant || !isAvailable) return

    startTransition(async () => {
      await addItem(selectedVariant, product)
    })
  }

  const getButtonText = () => {
    if (!product.availableForSale) return 'Sold Out'
    if (!selectedVariant?.availableForSale) return 'Unavailable'
    if (isPending) return 'Adding...'
    return 'Add to Bag'
  }

  return (
    <Button
      onClick={handleAddToCart}
      disabled={!isAvailable || isPending}
      className={cn('w-full', className)}
      size="lg"
      {...props}
    >
      {isPending ? (
        <Spinner className="mr-2 h-4 w-4" />
      ) : showIcon ? (
        <ShoppingBag className="mr-2 h-4 w-4" />
      ) : null}
      {getButtonText()}
    </Button>
  )
}
