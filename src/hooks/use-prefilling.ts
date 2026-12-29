import { useEffect, useRef } from 'react'

// True only while a form is opening with saved details (Edit shipment).
// Fields check it so they keep the saved values instead of clearing them.
// It is switched off right after the form first loads.
export const usePrefilling = (hasSavedData: boolean) => {
  const isPrefilling = useRef(hasSavedData)
  useEffect(() => {
    const timer = setTimeout(() => {
      isPrefilling.current = false
    }, 0)
    return () => clearTimeout(timer)
  }, [])
  return isPrefilling
}
