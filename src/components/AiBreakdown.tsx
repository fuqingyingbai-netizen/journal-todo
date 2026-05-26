import { useState } from 'react';
import { breakdownTask } from '../api/deepseek';
import { DEFAULT_TAG } from '../utils/tags';

interface AiBreakdownProps {
  text: string;
  activeTag: string;
  apiKey: string | null;
  onOpenSettings: () => void;
  onAddTodos: (texts: string[], tag: string) => void;
}

export default function AiBreakdown({
  text,
  activeTag,
  apiKey,
  onOpenSettings,
  onAddTodos,
}: AiBreakdownProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBreakdown = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (!apiKey) {
      onOpenSettings();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await breakdownTask(trimmed, apiKey);
      const tag = activeTag === 'all' ? DEFAULT_TAG : activeTag;
      onAddTodos(result.subtasks, tag);
    } catch (e) {
      setError(e instanceof Error ? e.message : '未知错误');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-breakdown">
      <button
        className={`ai-btn${loading ? ' loading' : ''}`}
        onClick={handleBreakdown}
        disabled={loading || !text.trim()}
        title={apiKey ? 'AI 拆解任务' : '请先设置 API Key'}
      >
        {loading ? <span className="ai-spinner" /> : '🤖'}
      </button>
      {error && <div className="ai-error">{error}</div>}
    </div>
  );
}
