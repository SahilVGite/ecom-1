import { createContext, useContext } from 'react'

export const StoreContext = createContext(null)
export const useStore = () => useContext(StoreContext)

export const FREE_SHIPPING_AT = 200
