'use client'

import { Fragment } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/components/cart/cart-context'
import { formatPrice } from '@/lib/shopify/utils'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/config/site'

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateItem, removeItem, isLoading } = useCart()
  const { cart: c } = siteConfig

  const lines = cart?.lines.edges ?? []
  const totalAmount = cart?.cost.totalAmount

  return (
    <Fragment>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300',
          cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-full max-w-md bg-background shadow-2xl transition-transform duration-300 ease-out flex flex-col',
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-serif text-xl font-medium flex items-center gap-3">
            <ShoppingBag className="h-5 w-5" />
            {c.title}
          </h2>
          <button onClick={() => setCartOpen(false)} className="p-2 -m-2 text-foreground/70 hover:text-foreground transition-colors">
            <span className="sr-only">Close</span>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mb-4" />
              <h3 className="font-serif text-lg font-medium mb-2">{c.emptyTitle}</h3>
              <p className="text-sm text-muted-foreground mb-6">{c.emptyDescription}</p>
              <Button onClick={() => setCartOpen(false)} asChild>
                <Link href="/shop">
                  {c.emptyCtaText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {lines.map(({ node: line }) => {
                const image = line.merchandise.product?.images?.edges?.[0]?.node
                const productTitle = line.merchandise.product?.title
                const variantTitle = line.merchandise.title !== 'Default Title' ? line.merchandise.title : null
                const price = line.merchandise.price

                return (
                  <li key={line.id} className="p-6">
                    <div className="flex gap-4">
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                        {image?.url ? (
                          <Image src={image.url} alt={image.altText || productTitle || 'Product'} fill className="object-cover" />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <ShoppingBag className="h-8 w-8 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium leading-tight">{productTitle}</h3>
                            {variantTitle && (
                              <p className="mt-1 text-xs text-muted-foreground">{variantTitle}</p>
                            )}
                          </div>
                          <p className="text-sm font-medium">
                            {formatPrice(price.amount, price.currencyCode)}
                          </p>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center border border-border rounded-md">
                            <button onClick={() => updateItem(line.id, line.quantity - 1)} disabled={isLoading} className="p-2 text-foreground/70 hover:text-foreground transition-colors disabled:opacity-50">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-sm font-medium min-w-[2rem] text-center">{line.quantity}</span>
                            <button onClick={() => updateItem(line.id, line.quantity + 1)} disabled={isLoading} className="p-2 text-foreground/70 hover:text-foreground transition-colors disabled:opacity-50">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button onClick={() => removeItem(line.id)} disabled={isLoading} className="text-xs text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 underline-animate">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-border p-6 space-y-4 bg-muted/30">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{c.subtotalLabel}</span>
              <span className="text-lg font-medium">
                {totalAmount && formatPrice(totalAmount.amount, totalAmount.currencyCode)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{c.taxNote}</p>
            <Button asChild className="w-full" size="lg">
              <a href={cart?.checkoutUrl}>
                {c.checkoutText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <button onClick={() => setCartOpen(false)} className="w-full text-sm text-center text-muted-foreground hover:text-foreground transition-colors underline-animate">
              {c.continueShoppingText}
            </button>
          </div>
        )}
      </div>
    </Fragment>
  )
}