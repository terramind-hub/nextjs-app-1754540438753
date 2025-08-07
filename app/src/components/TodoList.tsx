'use client';
import { Todo } from './TodoApp';
import { CheckIcon, TrashIcon } from '@heroicons/react/solid';

interface TodoListProps {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

export default function TodoList({ todos, toggleTodo, deleteTodo }: TodoListProps) {
  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li key={todo.id} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="form-checkbox"
          />
          <span className={todo.completed ? 'line-through' : ''}>{todo.text}</span>
          <button onClick={() => deleteTodo(todo.id)} className="text-red-500 hover:text-red-700">
            <TrashIcon className="w-5 h-5" />
          </button>
        </li>
      ))}
    </ul>
  );
}