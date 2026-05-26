import type { TodoItem as TodoItemType } from '../types/todo';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

interface TodoListProps {
  items: TodoItemType[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoList({ items, onToggle, onDelete }: TodoListProps) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul className="task-list">
      {items.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
