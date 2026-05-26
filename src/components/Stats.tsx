import type { TodoStats } from '../types/todo';

interface StatsProps {
  stats: TodoStats;
}

export default function Stats({ stats }: StatsProps) {
  return (
    <div className="stats">
      <span className="stat-badge">
        📋 共 <strong>{stats.total}</strong> 项
      </span>
      <span className="stat-badge done">
        ✅ 完成 <strong>{stats.done}</strong> 项
      </span>
      <span className="stat-badge" style={{ background: 'var(--tag-yellow)' }}>
        ⏳ 待办 <strong>{stats.todo}</strong> 项
      </span>
    </div>
  );
}
