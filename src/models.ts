export interface ModelOption {
  id: string;
  name: string;
  provider: string;
  providerSlug: string;
}

export interface ModelGroup {
  provider: string;
  providerSlug: string;
  models: ModelOption[];
}

export const DEFAULT_MODEL_ID = 'qwen3.8-flash';

export const MODEL_GROUPS: ModelGroup[] = [
  {
    provider: 'Qwen (Alibaba Model Studio)',
    providerSlug: 'dashscope',
    models: [
      { id: 'qwen3.8-flash', name: 'Qwen 3.8 Flash', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'qwen3.8-max', name: 'Qwen 3.8 Max', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'qwen3.7-max', name: 'Qwen 3.7 Max', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'qwen3.7-plus', name: 'Qwen 3.7 Plus', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'qwen3.6-max', name: 'Qwen 3.6 Max', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'qwen3.6-plus', name: 'Qwen 3.6 Plus', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'qwen3.6-flash', name: 'Qwen 3.6 Flash', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'kimi-k2.7-code', name: 'Kimi K2.7 Code', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'glm-5.2', name: 'GLM 5.2', provider: 'Qwen', providerSlug: 'dashscope' },
      { id: 'deepseek-v4-flash-0731', name: 'DeepSeek V4 Flash (0731)', provider: 'Qwen', providerSlug: 'dashscope' },
    ],
  },
];

export const getAllModels = (): ModelOption[] => {
  return MODEL_GROUPS.flatMap((group) => group.models);
};

export const getModelById = (id: string): ModelOption | undefined => {
  return getAllModels().find((m) => m.id === id);
};

export const getModelDisplayName = (modelId: string): string => {
  const model = getModelById(modelId);
  if (model) return model.name;
  const parts = modelId.split('/');
  return parts.length > 1 ? parts[parts.length - 1] : modelId;
};
