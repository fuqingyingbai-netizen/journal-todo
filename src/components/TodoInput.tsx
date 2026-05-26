import { useState } from 'react';
import { DEFAULT_TAG } from '../utils/tags';
import AiBreakdown from './AiBreakdown';

interface TodoInputProps {
  activeTag: string;
  apiKey: string | null;
  onOpenSettings: () => void;
  onAdd: (text: string, tag: string) => void;
  onAddTodos: (texts: string[], tag: string) => void;
}

export default function TodoInput({
  activeTag,
  apiKey,
  onOpenSettings,
  onAdd,
  onAddTodos,
}: TodoInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const tag = activeTag === 'all' ? DEFAULT_TAG : activeTag;
    onAdd(trimmed, tag);
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="input-row">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="写下一件要做的事..."
        maxLength={120}
      />
      <AiBreakdown
        text={text}
        activeTag={activeTag}
        apiKey={apiKey}
        onOpenSettings={onOpenSettings}
        onAddTodos={(texts, tag) => {
          onAddTodos(texts, tag);
          setText('');
        }}
      />
      <button onClick={handleSubmit} title="添加">
        ＋
      </button>
    </div>
  );
}
