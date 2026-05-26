import { useRef, useState, useEffect, type ReactNode } from 'react';

interface NotebookProps {
  children: ReactNode;
}

export default function Notebook({ children }: NotebookProps) {
  const notebookRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(20);

  useEffect(() => {
    const calculateLines = () => {
      if (notebookRef.current) {
        const h = notebookRef.current.clientHeight + 300;
        setLineCount(Math.ceil(h / 38));
      }
    };

    calculateLines();

    const observer = new ResizeObserver(calculateLines);
    if (notebookRef.current) {
      observer.observe(notebookRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="notebook" ref={notebookRef}>
      <div className="paper-lines">
        {Array.from({ length: lineCount }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="margin-line" />
      <div className="washi top" />
      <div className="content">{children}</div>
    </div>
  );
}
