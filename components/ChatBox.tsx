"use client"

import React, { useState, useEffect } from "react"

type ChatBoxProps = {
  slug: string
  startedOverride?: boolean
}

export function ChatBox({ slug, startedOverride }: ChatBoxProps) {
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  // Gate Q&A based on localStorage flag written by ProgressTag
  useEffect(() => {
    try {
      const raw = localStorage.getItem(`progress/${slug}/started`)
      setStarted(raw === "true")
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [slug])

  async function onAsk(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setAnswer(null)
    setLoading(true)
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, slug }),
      })
      if (!res.ok) {
        throw new Error("Failed to get answer")
      }
      const data = (await res.json()) as { answer: string }
      setAnswer(data.answer)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const isStarted = (typeof startedOverride === "boolean" ? startedOverride : started)

  return (
    <div className="mt-6 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4">
      <form onSubmit={onAsk} className="flex gap-2">
        <input
          className="flex-1 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 focus:outline-none"
          placeholder={isStarted ? "Ask a question about this course" : "Start the course to enable Q&A"}
          disabled={!hydrated || !isStarted}
          readOnly={!hydrated || !isStarted}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || question.trim().length === 0 || !isStarted}
          className="rounded-md bg-black text-white px-4 py-2 text-sm disabled:opacity-60 dark:bg-white dark:text-black"
        >
          {loading ? "Asking..." : "Ask"}
        </button>
      </form>
      {!isStarted && (
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
          Q&amp;A is locked. Click “Start course” above to activate it.
        </p>
      )}
      {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
      {answer && isStarted && (
        <div className="mt-4 rounded-md bg-zinc-50 dark:bg-zinc-900 p-3 text-sm whitespace-pre-wrap">
          {answer}
        </div>
      )}
    </div>
  )
}


