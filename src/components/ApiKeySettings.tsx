import { useState } from 'react';

interface ApiKeySettingsProps {
  show: boolean;
  savedKey: string | null;
  source: 'env' | 'local' | null;
  onSave: (key: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export default function ApiKeySettings({
  show,
  savedKey,
  source,
  onSave,
  onClear,
  onClose,
}: ApiKeySettingsProps) {
  const [input, setInput] = useState('');

  if (!show) return null;

  const handleSave = () => {
    const trimmed = input.trim();
    if (trimmed) {
      onSave(trimmed);
      setInput('');
    }
  };

  return (
    <div className="api-key-settings">
      <div className="api-key-header">
        <span>🔑 API Key 设置</span>
        <button className="api-key-close" onClick={onClose} title="关闭">
          ✕
        </button>
      </div>

      <div className="api-key-body">
        {source === 'env' ? (
          <p className="api-key-status env">
            ✅ 已从环境变量 <code>VITE_DEEPSEEK_API_KEY</code> 读取
          </p>
        ) : source === 'local' ? (
          <p className="api-key-status saved">
            ✅ 已保存 API Key（{savedKey!.slice(0, 4)}...{savedKey!.slice(-4)}）
            <button className="api-key-clear-link" onClick={onClear}>
              清除
            </button>
          </p>
        ) : (
          <p className="api-key-status none">
            ⚠️ 未设置 API Key，AI 拆解功能不可用
          </p>
        )}

        {source !== 'env' && (
          <div className="api-key-input-row">
            <input
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              placeholder="输入 DeepSeek API Key..."
              className="api-key-input"
            />
            <button className="api-key-save-btn" onClick={handleSave}>
              保存
            </button>
          </div>
        )}

        <p className="api-key-hint">
          获取 Key：
          <a
            href="https://platform.deepseek.com/api_keys"
            target="_blank"
            rel="noopener noreferrer"
          >
            platform.deepseek.com
          </a>
        </p>
      </div>
    </div>
  );
}
