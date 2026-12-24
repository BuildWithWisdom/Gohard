export const DEFAULT_MODEL_ID = 'qwen3.8-flash';
export const DEFAULT_EMBEDDING_MODEL_ID = 'text-embedding-v4';
export const EMBEDDING_DIMENSIONS = 1024;
export const DEFAULT_DASHSCOPE_BASE_URL = 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1';

export interface DashScopeConfig {
  apiKey: string;
  baseUrl: string;
}

export function getDashScopeConfig(overrides?: {
  apiKey?: string;
  baseUrl?: string;
}): DashScopeConfig | null {
  const apiKey = overrides?.apiKey || process.env.DASHSCOPE_API_KEY;
  if (!apiKey) {
    return null;
  }

  const rawBaseUrl =
    overrides?.baseUrl || process.env.DASHSCOPE_BASE_URL || DEFAULT_DASHSCOPE_BASE_URL;
  const baseUrl = rawBaseUrl.replace(/\/+$/, '');

  return { apiKey, baseUrl };
}
