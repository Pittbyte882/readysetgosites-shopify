'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import { Product, ProductVariant } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'

interface VariantSelectorProps {
  product: Product
}

export function VariantSelector({ product }: VariantSelectorProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const options = product.options || []
  const variants = product.variants || []

  const selectedOptions = useMemo(() => {
    const selected: Record<string, string> = {}
    options.forEach((option) => {
      const value = searchParams.get(option.name.toLowerCase())
      if (value) {
        selected[option.name] = value
      } else if (option.values.length > 0) {
        selected[option.name] = option.values[0]
      }
    })
    return selected
  }, [options, searchParams])

  const updateOption = useCallback(
    (optionName: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set(optionName.toLowerCase(), value)
      router.replace(`?${params.toString()}`, { scroll: false })
    },
    [router, searchParams]
  )

  const isOptionAvailable = useCallback(
    (optionName: string, value: string) => {
      // Check if any variant with this option value is available
      const testOptions = { ...selectedOptions, [optionName]: value }
      
      return variants.some((variant) => {
        const variantOptions: Record<string, string> = {}
        variant.selectedOptions.forEach((opt) => {
          variantOptions[opt.name] = opt.value
        })

        // Check if this variant matches the test options
        const matches = Object.entries(testOptions).every(
          ([name, val]) => variantOptions[name] === val
        )

        return matches && variant.availableForSale
      })
    },
    [selectedOptions, variants]
  )

  if (options.length === 0 || (options.length === 1 && options[0].values.length <= 1)) {
    return null
  }

  return (
    <div className="space-y-6">
      {options.map((option) => (
        <div key={option.id}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">{option.name}</span>
            <span className="text-sm text-muted-foreground">
              {selectedOptions[option.name]}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isSelected = selectedOptions[option.name] === value
              const isAvailable = isOptionAvailable(option.name, value)
              const isColor = option.name.toLowerCase() === 'color'

              return (
                <button
                  key={value}
                  onClick={() => updateOption(option.name, value)}
                  disabled={!isAvailable}
                  className={cn(
                    'relative transition-all duration-200',
                    isColor
                      ? 'w-10 h-10 rounded-full border-2'
                      : 'px-4 py-2 text-sm border rounded-md min-w-[3rem]',
                    isSelected
                      ? isColor
                        ? 'border-foreground ring-2 ring-foreground ring-offset-2'
                        : 'border-foreground bg-foreground text-background'
                      : isColor
                        ? 'border-border hover:border-foreground/50'
                        : 'border-border hover:border-foreground/50',
                    !isAvailable && 'opacity-30 cursor-not-allowed'
                  )}
                  title={value}
                >
                  {isColor ? (
                    <span
                      className="absolute inset-1 rounded-full"
                      style={{
                        backgroundColor: value.toLowerCase(),
                      }}
                    />
                  ) : (
                    value
                  )}
                  {!isAvailable && !isColor && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-full h-px bg-foreground/50 rotate-45 absolute" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export function useSelectedVariant(product: Product): ProductVariant | null {
  const searchParams = useSearchParams()
  const options = product.options || []
  const variants = product.variants || []

  return useMemo(() => {
    const selectedOptions: Record<string, string> = {}
    options.forEach((option) => {
      const value = searchParams.get(option.name.toLowerCase())
      if (value) {
        selectedOptions[option.name] = value
      } else if (option.values.length > 0) {
        selectedOptions[option.name] = option.values[0]
      }
    })

    return variants.find((variant) => {
      return variant.selectedOptions.every(
        (opt) => selectedOptions[opt.name] === opt.value
      )
    }) || variants[0] || null
  }, [options, variants, searchParams])
}
