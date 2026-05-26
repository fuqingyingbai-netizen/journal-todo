import type { TodoItem as TodoItemType } from '../types/todo';

interface TodoItemProps {
  item: TodoItemType;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={item.done ? 'done' : ''}>
      <div className="circle" onClick={() => onToggle(item.id)} />
      <span className="text">{item.text}</span>
      <span
        style={{
          fontSize: '10px',
          color: 'var(--ink-light)',
          background: 'var(--tag-yellow)',
          padding: '2px 8px',
          borderRadius: '10px',
          flexShrink: 0,
        }}
      >
        {item.tag}
      </span>
      <button className="del" onClick={() => onDelete(item.id)} title="删除">
        ✕
      </button>
    </li>
  );
}
