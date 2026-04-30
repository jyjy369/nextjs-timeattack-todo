import Link from "next/link";

export default function TodoCard({ todo }) {
  return (
    <Link href={`/todos/${todo.id}`} className="block border p-4">
      <h2 className="font-bold">{todo.title}</h2>
      <p>{todo.content}</p>
      <p>{todo.completed ? "완료" : "진행 중"}</p>
    </Link>
  );
}
