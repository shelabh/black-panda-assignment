"use client"

import { useEffect, useState } from "react"

type ProgressTagProps = {
  slug: string
  onStarted?: () => void
}

export function ProgressTag({ slug, onStarted }: ProgressTagProps) {
  const storageKey = `progress/${slug}/started`
  const [started, setStarted] = useState<boolean>(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      setStarted(raw === "true")
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [storageKey])

  function start() {
    try {
      localStorage.setItem(storageKey, "true")
      setStarted(true)
      onStarted?.()
    } catch {
      // ignore
    }
  }

  if (!hydrated) return null

  return started ? (
    <span className="inline-flex items-center rounded-full border border-green-600 text-green-700 dark:text-green-400 px-3 py-1 text-xs">
      Course started
    </span>
  ) : (
    <button
      className="inline-flex items-center rounded-full bg-black text-white px-3 py-1 text-xs hover:opacity-90 dark:bg-white dark:text-black"
      onClick={start}
    >
      Start course
    </button>
  )
}



