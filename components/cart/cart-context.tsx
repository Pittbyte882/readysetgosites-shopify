'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react'
import {
  ShopifyCart,
  ShopifyCartLine,
  Product,
  ProductVariant,
} from '@/lib/shopify/types'
import {
  createCart,
  addCartLines,
  updateCartLines,
  removeCartLines,
  getCart,
} from '@/lib/shopify'

interface CartContextType {
  cart: ShopifyCart | null
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  addItem: (variant: ProductVariant, product: Product) => Promise<void>
  updateItem: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
  cartCount: number
  isLoading: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_ID_KEY = 'shopify_cart_id'

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Initialize cart from localStorage
  useEffect(() => {
    const initializeCart = async () => {
      const cartId = localStorage.getItem(CART_ID_KEY)
      if (cartId) {
        try {
          const existingCart = await getCart(cartId)
          if (existingCart) {
            setCart(existingCart)
            return
          }
        } catch (error) {
          console.error('Failed to fetch existing cart:', error)
        }
      }
    }
    initializeCart()
  }, [])

  const ensureCart = useCallback(async (): Promise<ShopifyCart> => {
    if (cart) return cart
    const newCart = await createCart()
    localStorage.setItem(CART_ID_KEY, newCart.id)
    setCart(newCart)
    return newCart
  }, [cart])

  const addItem = useCallback(
    async (variant: ProductVariant, product: Product) => {
      setIsLoading(true)
      try {
        const currentCart = await ensureCart()
        const updatedCart = await addCartLines(currentCart.id, [
          { merchandiseId: variant.id, quantity: 1 },
        ])
        setCart(updatedCart)
        setCartOpen(true)
      } catch (error) {
        console.error('Failed to add item to cart:', error)
      } finally {
        setIsLoading(false)
      }
    },
    [ensureCart]
  )

  const updateItem = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return
      setIsLoading(true)
      try {
        if (quantity === 0) {
          const updatedCart = await removeCartLines(cart.id, [lineId])
          setCart(updatedCart)
        } else {
          const updatedCart = await updateCartLines(cart.id, [
            { id: lineId, quantity },
          ])
          setCart(updatedCart)
        }
      } catch (error) {
        console.error('Failed to update cart item:', error)
      } finally {
        setIsLoading(false)
      }
    },
    [cart]
  )

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart) return
      setIsLoading(true)
      try {
        const updatedCart = await removeCartLines(cart.id, [lineId])
        setCart(updatedCart)
      } catch (error) {
        console.error('Failed to remove cart item:', error)
      } finally {
        setIsLoading(false)
      }
    },
    [cart]
  )

  const cartCount =
    cart?.lines.edges.reduce(
      (total: number, line: { node: ShopifyCartLine }) =>
        total + line.node.quantity,
      0
    ) ?? 0

  return (
    <CartContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addItem,
        updateItem,
        removeItem,
        cartCount,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
