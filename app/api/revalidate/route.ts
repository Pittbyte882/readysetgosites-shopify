import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

// POST /api/revalidate
// ── Shopify webhook to revalidate cached data when products/collections change
// ── TODO: Set up in Shopify Admin ─────────────────────────────────────────
//   1. Go to Shopify Admin → Settings → Notifications → Webhooks
//   2. Create webhooks for:
//      - products/create  → https://yourdomain.com/api/revalidate
//      - products/update  → https://yourdomain.com/api/revalidate
//      - products/delete  → https://yourdomain.com/api/revalidate
//      - collections/update → https://yourdomain.com/api/revalidate
//   3. Copy the webhook signing secret and add to .env.local:
//      SHOPIFY_WEBHOOK_SECRET=your_secret_here
// ──────────────────────────────────────────────────────────────────────────

async function verifyShopifyWebhook(req: NextRequest): Promise<boolean> {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET
  if (!secret) {
    // Allow in dev if no secret configured
    console.warn('[Revalidate] SHOPIFY_WEBHOOK_SECRET not set — skipping verification')
    return true
  }

  const hmac = req.headers.get('x-shopify-hmac-sha256')
  if (!hmac) return false

  try {
    const body = await req.text()
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    )
    const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(body))
    const computedHmac = Buffer.from(signature).toString('base64')
    return computedHmac === hmac
  } catch {
    return false
  }
}

export async function POST(req: NextRequest) {
  const topic = req.headers.get('x-shopify-topic') ?? 'unknown'

  const isValid = await verifyShopifyWebhook(req)
  if (!isValid) {
    console.warn(`[Revalidate] Invalid webhook signature for topic: ${topic}`)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  console.log(`[Revalidate] Received webhook: ${topic}`)

  try {
    if (topic.startsWith('products/')) {
      revalidatePath('/shop')
      revalidatePath('/collections')
      revalidatePath('/', 'layout')
      revalidateTag('products')
    }

    if (topic.startsWith('collections/')) {
      revalidatePath('/collections')
      revalidatePath('/', 'layout')
      revalidateTag('collections')
    }

    if (topic.startsWith('inventory_items/')) {
      revalidateTag('products')
    }

    return NextResponse.json({ success: true, revalidated: true, topic })
  } catch (err) {
    console.error('[Revalidate] Error:', err)
    return NextResponse.json(
      { error: 'Revalidation failed' },
      { status: 500 }
    )
  }
}

// GET — health check so you can verify the endpoint is reachable
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'Revalidation endpoint is active. Send POST requests from Shopify webhooks.',
  })
}