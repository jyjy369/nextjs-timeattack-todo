import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8 pt-24">
      <h1 className="mb-4 text-3xl font-bold">
        Next.js 타임어택을 시작해보세요
      </h1>

      <p className="mb-6 text-gray-600">해야 할 일을 추가하고 관리하세요.</p>

      <Link href="/todos" className="rounded bg-blue-500 px-4 py-2 text-white">
        Todo 목록으로 이동
      </Link>
    </main>
  );
}
