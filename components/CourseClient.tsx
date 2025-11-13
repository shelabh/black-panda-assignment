"use client"

import { useEffect, useState } from "react"
import { ProgressTag } from "@/components/ProgressTag"
import { ChatBox } from "@/components/ChatBox"

type CourseClientProps = {
  slug: string
  description: string
  content: string
}

export function CourseClient({ slug, description, content }: CourseClientProps) {
  const [started, setStarted] = useState(false)
  const [hydrated, setHydrated] = useState(false)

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

  return (
    <>
      <div className="mt-2 flex items-center gap-3">
        <p className="text-zinc-600 dark:text-zinc-400">{description}</p>
        <ProgressTag slug={slug} onStarted={() => setStarted(true)} />
      </div>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-medium">Lesson</h2>
        <pre className="whitespace-pre-wrap rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 text-sm bg-zinc-50 dark:bg-zinc-900">
          {content}
        </pre>
        <h3 className="text-lg font-medium mt-6">AI Tutor</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Ask questions about the content above. The tutor only answers from that content. Q&A activates after you start the course.
        </p>
        <ChatBox slug={slug} startedOverride={hydrated ? started : false} />
      </section>
    </>
  )
}


