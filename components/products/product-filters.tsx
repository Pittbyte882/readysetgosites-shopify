'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useState } from 'react'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/config/site'

const sortOptions = siteConfig.shop.sortOptions
const priceRanges = siteConfig.shop.priceRanges

interface ProductFiltersProps {
  productTypes?: string[]
  totalProducts?: number
}

export function ProductFilters({ productTypes = [], totalProducts }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  const currentSort = searchParams.get('sort') || 'relevance'
  const currentType = searchParams.get('type')
  const currentPrice = searchParams.get('price')

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newSearchParams = new URLSearchParams(searchParams.toString())
      
      Object.entries(params).forEach(([key, value]) => {
        if (value === null) {
          newSearchParams.delete(key)
        } else {
          newSearchParams.set(key, value)
        }
      })

      return newSearchParams.toString()
    },
    [searchParams]
  )

  const updateFilter = (key: string, value: string | null) => {
    const queryString = createQueryString({ [key]: value })
    router.push(`/shop${queryString ? `?${queryString}` : ''}`, { scroll: false })
  }

  const clearAllFilters = () => {
    router.push('/shop', { scroll: false })
  }

  const hasActiveFilters = currentType || currentPrice || currentSort !== 'relevance'

  const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-b border-border pb-6 mb-6 last:border-0 last:pb-0 last:mb-0">
      <h3 className="font-medium text-sm uppercase tracking-wider mb-4">{title}</h3>
      {children}
    </div>
  )

  const FilterContent = () => (
    <>
      {/* Sort */}
      <FilterSection title="Sort By">
        <div className="space-y-2">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateFilter('sort', option.value === 'relevance' ? null : option.value)}
              className={cn(
                'block w-full text-left text-sm py-1.5 transition-colors',
                currentSort === option.value
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Product Type */}
      {productTypes.length > 0 && (
        <FilterSection title="Category">
          <div className="space-y-2">
            <button
              onClick={() => updateFilter('type', null)}
              className={cn(
                'block w-full text-left text-sm py-1.5 transition-colors',
                !currentType
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              All Categories
            </button>
            {productTypes.map((type) => (
              <button
                key={type}
                onClick={() => updateFilter('type', type)}
                className={cn(
                  'block w-full text-left text-sm py-1.5 transition-colors',
                  currentType === type
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {type}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Price Range */}
      <FilterSection title="Price">
        <div className="space-y-2">
          <button
            onClick={() => updateFilter('price', null)}
            className={cn(
              'block w-full text-left text-sm py-1.5 transition-colors',
              !currentPrice
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            All Prices
          </button>
          {priceRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => updateFilter('price', range.value)}
              className={cn(
                'block w-full text-left text-sm py-1.5 transition-colors',
                currentPrice === range.value
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {range.label}
            </button>
          ))}
        </div>
      </FilterSection>
    </>
  )

  return (
    <>
      {/* Mobile filter bar */}
      <div className="lg:hidden flex items-center justify-between mb-6 pb-6 border-b border-border">
        <div>
          {totalProducts !== undefined && (
            <p className="text-sm text-muted-foreground">
              {totalProducts} {totalProducts === 1 ? 'product' : 'products'}
            </p>
          )}
        </div>
        <div className="flex items-center gap-4">
          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 text-sm font-medium"
            >
              Sort
              <ChevronDown className={cn('h-4 w-4 transition-transform', sortOpen && 'rotate-180')} />
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-lg shadow-lg z-20 py-2">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        updateFilter('sort', option.value === 'relevance' ? null : option.value)
                        setSortOpen(false)
                      }}
                      className={cn(
                        'block w-full text-left px-4 py-2 text-sm transition-colors',
                        currentSort === option.value
                          ? 'bg-muted text-foreground font-medium'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Filter button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileFiltersOpen(true)}
            className="gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filter
            {hasActiveFilters && (
              <span className="bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                !
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={cn(
          'fixed inset-0 z-50 lg:hidden transition-opacity duration-300',
          mobileFiltersOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div 
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm" 
          onClick={() => setMobileFiltersOpen(false)}
        />
        <div
          className={cn(
            'fixed inset-y-0 right-0 w-full max-w-sm bg-background shadow-xl transition-transform duration-300 ease-out overflow-y-auto',
            mobileFiltersOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="font-medium text-lg">Filters</h2>
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="p-2 -m-2"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-6">
            <FilterContent />
            {hasActiveFilters && (
              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => {
                  clearAllFilters()
                  setMobileFiltersOpen(false)
                }}
              >
                Clear All Filters
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-medium">Filters</h2>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
              >
                Clear all
              </button>
            )}
          </div>
          <FilterContent />
        </div>
      </aside>
    </>
  )
}
