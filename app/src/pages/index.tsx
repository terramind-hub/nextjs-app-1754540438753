import TodoApp from '../components/TodoApp';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Todo Application</h1>
      <TodoApp />
    </main>
  );
}