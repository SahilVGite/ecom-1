import { createContext, useContext } from 'react'

export const TransitionContext = createContext(null)
export const useTransition = () => useContext(TransitionContext)
