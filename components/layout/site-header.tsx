"use client"

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react'
import { useCart } from '@/components/cart/cart-context'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'

export function SiteHeader() {
  const { cartCount, setCartOpen } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button type="button" onClick={() => setMobileMenuOpen(true)} className="inline-flex items-center justify-center p-2 -m-2">
            <span className="sr-only">Open main menu</span>
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="font-serif text-2xl tracking-tight font-medium">
              {siteConfig.name}
            </span>
          </Link>
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex lg:gap-x-12">
          {siteConfig.nav.main.map((item) => (
            <Link key={item.name} href={item.href} className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              {item.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex flex-1 justify-end items-center gap-4">
          <button className="p-2 -m-2 text-foreground/70 hover:text-foreground transition-colors">
            <span className="sr-only">Search</span>
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <Link href="/account" className="hidden sm:block p-2 -m-2 text-foreground/70 hover:text-foreground transition-colors">
            <span className="sr-only">Account</span>
            <User className="h-5 w-5" aria-hidden="true" />
          </Link>
          <button onClick={() => setCartOpen(true)} className="p-2 -m-2 text-foreground/70 hover:text-foreground transition-colors relative">
            <span className="sr-only">Shopping bag</span>
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={cn('fixed inset-0 z-50 lg:hidden transition-opacity duration-300', mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')}>
        <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        <div className={cn('fixed inset-y-0 left-0 w-full max-w-sm bg-background shadow-xl transition-transform duration-300 ease-out', mobileMenuOpen ? 'translate-x-0' : '-translate-x-full')}>
          <div className="flex items-center justify-between p-6 border-b border-border">
            <Link href="/" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
              <span className="font-serif text-2xl tracking-tight font-medium">{siteConfig.name}</span>
            </Link>
            <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-2 -m-2">
              <span className="sr-only">Close menu</span>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root px-6">
            <div className="space-y-1">
              {siteConfig.nav.main.map((item) => (
                <Link key={item.name} href={item.href} className="block py-3 text-lg font-medium text-foreground/80 hover:text-foreground transition-colors border-b border-border/50" onClick={() => setMobileMenuOpen(false)}>
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-border">
              <Link href="/account" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <User className="h-4 w-4" />
                  Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}