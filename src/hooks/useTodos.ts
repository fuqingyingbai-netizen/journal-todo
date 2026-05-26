import { useState, useEffect, useMemo, useCallback } from 'react';
import type { TodoItem, TodoStats } from '../types/todo';

const STORAGE_KEY = 'journal_todos';

export function useTodos() {
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = useMemo(() => {
    if (filter === 'all') return todos;
    return todos.filter((t) => t.tag === filter);
  }, [todos, filter]);

  const stats: TodoStats = useMemo(() => {
    const done = todos.filter((t) => t.done).length;
    return {
      total: todos.length,
      done,
      todo: todos.length - done,
    };
  }, [todos]);

  const addTodo = useCallback((text: string, tag: string) => {
    const newItem: TodoItem = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      tag,
    };
    setTodos((prev) => [newItem, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addTodos = useCallback((texts: string[], tag: string) => {
    const newItems: TodoItem[] = texts.map((text, i) => ({
      id: Date.now() + i,
      text: text.trim(),
      done: false,
      tag,
    }));
    setTodos((prev) => [...newItems, ...prev]);
  }, []);

  const clearDone = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.done));
  }, []);

  return {
    filteredTodos,
    filter,
    setFilter,
    stats,
    addTodo,
    addTodos,
    toggleTodo,
    deleteTodo,
    clearDone,
  };
}
