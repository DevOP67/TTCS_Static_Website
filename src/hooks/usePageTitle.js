import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | TTCS` : 'TTCS | Trust The Best'
  }, [title])
}
