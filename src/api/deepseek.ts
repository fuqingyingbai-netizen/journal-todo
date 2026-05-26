import type { DeepSeekRequest, SubtaskResult } from '../types/api';

const DEEPSEEK_BASE_URL = 'https://api.deepseek.com/v1';

const SYSTEM_PROMPT = `你是一个任务管理助手。用户会给你一句话描述一个任务，你需要将其拆解为3-8个具体可执行的子任务。

要求：
1. 每个子任务简洁明确，10字以内为佳
2. 子任务应该是可直接执行的行动项
3. 按照逻辑顺序排列
4. 用中文输出
5. 以JSON格式返回：{"subtasks": ["子任务1", "子任务2", ...]}`;

export async function breakdownTask(
  text: string,
  apiKey: string
): Promise<SubtaskResult> {
  const body: DeepSeekRequest = {
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: text },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
    max_tokens: 1024,
  };

  const response = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = (err as { error?: { message?: string } }).error?.message;
    throw new Error(msg || `API 请求失败 (${response.status})`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('AI 返回内容为空，请重试');
  }

  try {
    const parsed = JSON.parse(content) as SubtaskResult;
    if (
      !parsed.subtasks ||
      !Array.isArray(parsed.subtasks) ||
      parsed.subtasks.length === 0
    ) {
      throw new Error('AI 返回格式异常，请重试');
    }
    return parsed;
  } catch {
    throw new Error('AI 返回解析失败，请重试');
  }
}
