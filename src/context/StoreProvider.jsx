import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { productById } from '../data/products'
import { StoreContext } from './store'

function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function usePersisted(key, isValid) {
  const [value, setValue] = useState(() => read(key).filter(isValid))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be unavailable (private mode); the store still works in memory.
    }
  }, [key, value])
  return [value, setValue]
}

const validLine = (line) => Boolean(productById[line?.id])
const validId = (id) => Boolean(productById[id])

function StoreProvider({ children }) {
  const [cart, setCart] = usePersisted('orva:cart', validLine)
  const [wishlist, setWishlist] = usePersisted('orva:wishlist', validId)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const dismissToast = useCallback(() => setToast(null), [])
  const openCart = useCallback(() => {
    setCartOpen(true)
    setToast(null)
  }, [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const notify = useCallback((message, action) => {
    clearTimeout(toastTimer.current)
    setToast({ message, action, stamp: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }, [])

  const addToCart = useCallback(
    (product, { size, color, qty = 1 } = {}) => {
      const pickedSize = size ?? product.sizes[0]
      const pickedColor = color ?? product.colors[0].name
      const key = `${product.id}|${pickedSize}|${pickedColor}`
      setCart((lines) =>
        lines.some((l) => l.key === key)
          ? lines.map((l) => (l.key === key ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
          : [...lines, { key, id: product.id, size: pickedSize, color: pickedColor, qty }],
      )
      notify(`${product.name} added to your bag`, 'bag')
    },
    [notify, setCart],
  )

  const setQty = useCallback(
    (key, qty) =>
      setCart((lines) =>
        lines.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)),
      ),
    [setCart],
  )

  const removeLine = useCallback(
    (key) => setCart((lines) => lines.filter((l) => l.key !== key)),
    [setCart],
  )

  const toggleWish = useCallback(
    (id) => {
      const saved = wishlist.includes(id)
      setWishlist(saved ? wishlist.filter((x) => x !== id) : [...wishlist, id])
      notify(saved ? 'Removed from saved' : 'Saved for later')
    },
    [wishlist, setWishlist, notify],
  )

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      count: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: cart.reduce((n, l) => n + l.qty * productById[l.id].price, 0),
      cartOpen,
      openCart,
      closeCart,
      addToCart,
      setQty,
      removeLine,
      toggleWish,
      toast,
      dismissToast,
    }),
    [cart, wishlist, cartOpen, openCart, closeCart, addToCart, setQty, removeLine, toggleWish, toast, dismissToast],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export default StoreProvider
