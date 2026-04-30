import TodoCard from "../components/TodoCard";

async function getTodos() {
  const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  const res = await fetch(`${apiUrl}/todos`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("할 일 목록을 불러오지 못했습니다.");
  }

  return res.json();
}

export default async function TodosPage() {
  const todos = await getTodos();

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-6 text-3xl font-bold">할 일 목록</h1>

      <div className="grid gap-4">
        {todos.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>
    </main>
  );
}
