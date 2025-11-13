import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6 py-24 px-8  text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold ">
          LMS for Founders &amp; teams learning growth, systems, and AI
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          A tiny, AI-powered learning slice you can try right now.
        </p>
        <div className="pt-2">
          <Link
            href="/courses"
            
          >
            <button className="inline-flex items-center rounded-md bg-black text-white px-5 py-3 text-base hover:opacity-90 dark:bg-white dark:text-black">
              View Courses
            </button>
          
          </Link>
        </div>
      </main>
    </div>
  );
}
