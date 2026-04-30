import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b px-8 py-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between">
        <Link href="/" className="font-bold">
          Todo App
        </Link>

        <div className="flex gap-4">
          <Link href="/">홈</Link>
          <Link href="/todos">할 일</Link>
        </div>
      </nav>
    </header>
  );
}
