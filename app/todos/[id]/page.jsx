import { notFound } from "next/navigation";

async function getTodo(id) {
  const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  const res = await fetch(`${apiUrl}/todos`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("할 일 목록을 불러오지 못했습니다.");
  }

  return res.json();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const todo = await getTodo(id);

  return {
    title: `${todo.title} : Todo App`,
    description: todo.content,
  };
}

export default async function TodoDetailPage({ params }) {
  const { id } = await params;
  const todo = await getTodo(id);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{todo.title}</h1>

      <p>{todo.content}</p>

      <p>카테고리: {todo.category}</p>
      <p>우선순위: {todo.priority}</p>
      <p>완료 여부: {todo.completed ? "완료" : "진행 중"}</p>
      <p>생성일: {todo.createdAt}</p>
    </main>
  );
}
