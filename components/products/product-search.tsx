'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useCallback, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/config/site'

interface ProductSearchProps {
  className?: string
}

export function ProductSearch({ className }: ProductSearchProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(currentQuery)

  useEffect(() => {
    setQuery(currentQuery)
  }, [currentQuery])

  const updateSearch = useCallback(
    (newQuery: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (newQuery.trim()) {
        params.set('q', newQuery.trim())
      } else {
        params.delete('q')
      }
      router.push(`/shop${params.toString() ? `?${params.toString()}` : ''}`, { scroll: false })
    },
    [router, searchParams]
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateSearch(query)
  }

  const clearSearch = () => {
    setQuery('')
    updateSearch('')
  }

  return (
    <form onSubmit={handleSubmit} className={cn('relative', className)}>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder={siteConfig.search.placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-11 pr-10 h-12 bg-muted/50 border-transparent focus:bg-background focus:border-input"
        />
        {query && (
          <button type="button" onClick={clearSearch} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-4 w-4" />
            <span className="sr-only">Clear search</span>
          </button>
        )}
      </div>
    </form>
  )
}