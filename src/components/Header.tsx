import type { ReactNode } from 'react';
import { formatChineseDate } from '../utils/date';

interface HeaderProps {
  children?: ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <div className="header">
      <div className="date">{formatChineseDate()}</div>
      <h1>今日待办</h1>
      <div className="sticker">📎</div>
      {children}
    </div>
  );
}
