import type { TagDef } from '../types/todo';

export const TAGS: TagDef[] = [
  { key: 'all',  label: '全部' },
  { key: '工作', label: '💼 工作' },
  { key: '生活', label: '🏡 生活' },
  { key: '学习', label: '📖 学习' },
  { key: '其他', label: '📌 其他' },
];

export const DEFAULT_TAG = '其他';
