'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * On phones, comparison tables (.cmp-table) are shown as one card per row.
 * Each cell then needs its column name, which this copies from the table
 * head into a data-label attribute that the CSS prints above the value.
 */
export default function TableLabels() {
  const pathname = usePathname()

  useEffect(() => {
    document.querySelectorAll<HTMLTableElement>('table.cmp-table').forEach((table) => {
      const heads = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent?.trim() ?? '')
      table.querySelectorAll('tbody tr').forEach((row) => {
        Array.from(row.children).forEach((cell, i) => {
          if (heads[i] && !cell.hasAttribute('data-label')) cell.setAttribute('data-label', heads[i])
        })
      })
    })
  }, [pathname])

  return null
}
