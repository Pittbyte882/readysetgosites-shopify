import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/shopify'

// GET /api/search?q=sofa&limit=8
// Proxies Shopify product search — used by the search UI component
// ── TODO: Wire up to your search component ────────────────────────────────
//   Example fetch from client:
//   const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=6`)
//   const { products } = await res.json()
// ──────────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('q')?.trim()
  const limit = Math.min(Number(searchParams.get('limit') ?? 8), 24)

  if (!query || query.length < 2) {
    return NextResponse.json(
      { error: 'Search query must be at least 2 characters.' },
      { status: 400 }
    )
  }

  try {
    const products = await getProducts({
      first:   limit,
      sortKey: 'RELEVANCE',
      query,
    })

    const simplified = products.map(p => ({
      id:     p.id,
      title:  p.title,
      handle: p.handle,
      price:  p.priceRange.minVariantPrice,
      image:  p.images.edges[0]?.node ?? null,
      availableForSale: p.availableForSale,
    }))

    return NextResponse.json({
      products: simplified,
      total:    simplified.length,
      query,
    })
  } catch (err) {
    console.error('[Search API] Error:', err)
    return NextResponse.json(
      { error: 'Search failed. Please try again.' },
      { status: 500 }
    )
  }
}