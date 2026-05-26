interface FooterProps {
  onClearDone: () => void;
  hasDoneItems: boolean;
}

export default function Footer({ onClearDone, hasDoneItems }: FooterProps) {
  return (
    <div className="footer">
      <span style={{ fontSize: '11px', color: 'var(--ink-light)' }}>
        点击圆圈 = 完成 · 双击删除
      </span>
      {hasDoneItems && (
        <button className="clear-done" onClick={onClearDone}>
          清除已完成
        </button>
      )}
    </div>
  );
}
