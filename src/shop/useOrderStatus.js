import { useState, useEffect, useRef } from 'react'
import { getOrderStatus } from './api'

export function useOrderStatus(key) {
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!key) return

    let active = true

    async function poll() {
      try {
        const data = await getOrderStatus(key)
        if (!active) return
        setOrder(data)
        if (data.state === 'paid' || data.state === 'expired' || data.state === 'cancelled') {
          clearInterval(intervalRef.current)
        }
      } catch (err) {
        if (!active) return
        setError(err)
        clearInterval(intervalRef.current)
      }
    }

    poll()
    intervalRef.current = setInterval(poll, 3000)

    return () => {
      active = false
      clearInterval(intervalRef.current)
    }
  }, [key])

  return { order, error }
}
