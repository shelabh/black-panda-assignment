import { NextResponse } from "next/server"
import { courseContentBySlug } from "@/data/courseContent"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "Missing GROQ_API_KEY" }, { status: 500 })
    }
    const { question, slug } = (await request.json()) as { question?: string; slug?: string }
    if (!question || !slug) {
      return NextResponse.json({ error: "Missing question or slug" }, { status: 400 })
    }
    if (!(slug in courseContentBySlug)) {
      return NextResponse.json({ error: "Unsupported course slug" }, { status: 400 })
    }

    const content = courseContentBySlug[slug]

    const body = {
      model: process.env.GROQ_MODEL ?? "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a concise, helpful course tutor. Only answer using the provided course content. If unknown, say you don’t know.",
        },
        {
          role: "user",
          content:
            `<CONTENT>\n${content}\n</CONTENT>\nAnswer the user's question strictly from <CONTENT>. Question: ${question}`,
        },
      ],
      temperature: 0.2,
    }

    const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    if (!resp.ok) {
      const text = await resp.text()
      return NextResponse.json({ error: "Groq error", detail: text }, { status: 500 })
    }
    const data = await resp.json()
    const answer: string =
      data?.choices?.[0]?.message?.content?.trim?.() ??
      "I don’t know based on the provided content."
    return NextResponse.json({ answer })
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}



