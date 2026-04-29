'use client'

import { useState, useEffect } from 'react'

interface Props {
  endTime: string
}

export function CountdownTimer({ endTime }: Props) {
  const [display, setDisplay] = useState('')

  useEffect(() => {
    function calc() {
      const diff = new Date(endTime).getTime() - Date.now()
      if (diff <= 0) {
        setDisplay('Berakhir')
        return
      }
      const h = Math.floor(diff / 3_600_000)
      const m = Math.floor((diff % 3_600_000) / 60_000)
      const s = Math.floor((diff % 60_000) / 1_000)
      setDisplay(
        `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      )
    }
    calc()
    const id = setInterval(calc, 1_000)
    return () => clearInterval(id)
  }, [endTime])

  return (
    <span className="font-mono font-bold tabular-nums text-orange-600">
      {display || '--:--:--'}
    </span>
  )
}
