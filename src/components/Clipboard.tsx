import type { ReactNode } from 'react';

interface ClipboardProps {
  children: ReactNode;
}

export default function Clipboard({ children }: ClipboardProps) {
  return <div className="clipboard">{children}</div>;
}
