import { useState, useEffect } from 'react';

export interface Model {
  id: string;
  name: string;
  provider: string;
  description: string;
  inputPrice: number;
  outputPrice: number;
  status: 'available' | 'deploying' | 'maintenance';
  contextLength: number;
  category: string;
  tags: string[];
}

// Mock models data
const mockModels: Model[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Most capable GPT-4 model with improved efficiency and lower cost',
    inputPrice: 0.01,
    outputPrice: 0.03,
    status: 'available',
    contextLength: 128000,
    category: 'Large Language Model',
    tags: ['chat', 'completion', 'reasoning']
  },
  {
    id: 'claude-3-opus',
    name: 'Claude-3 Opus',
    provider: 'Anthropic',
    description: 'Most powerful model for highly complex tasks requiring advanced reasoning',
    inputPrice: 0.015,
    outputPrice: 0.075,
    status: 'available',
    contextLength: 200000,
    category: 'Large Language Model',
    tags: ['chat', 'analysis', 'reasoning']
  },
  {
    id: 'llama-2-70b',
    name: 'Llama-2 70B',
    provider: 'Meta',
    description: 'Open source large language model with excellent performance',
    inputPrice: 0.0007,
    outputPrice: 0.0009,
    status: 'available',
    contextLength: 4096,
    category: 'Open Source',
    tags: ['open-source', 'chat', 'completion']
  },
  {
    id: 'mistral-8x7b',
    name: 'Mistral 8x7B',
    provider: 'Mistral AI',
    description: 'High-performance sparse mixture of experts model',
    inputPrice: 0.0007,
    outputPrice: 0.0007,
    status: 'deploying',
    contextLength: 32768,
    category: 'Mixture of Experts',
    tags: ['efficient', 'multilingual', 'code']
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    description: 'Advanced multimodal AI model with text and image capabilities',
    inputPrice: 0.0005,
    outputPrice: 0.0015,
    status: 'available',
    contextLength: 32768,
    category: 'Multimodal',
    tags: ['multimodal', 'vision', 'text']
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude-3 Haiku',
    provider: 'Anthropic',
    description: 'Fast and efficient model for everyday tasks',
    inputPrice: 0.00025,
    outputPrice: 0.00125,
    status: 'maintenance',
    contextLength: 200000,
    category: 'Large Language Model',
    tags: ['fast', 'efficient', 'chat']
  },
];

export function useModels() {
  const [models, setModels] = useState<Model[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchModels = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      setModels(mockModels);
    } catch (err) {
      setError('Failed to fetch models');
    } finally {
      setIsLoading(false);
    }
  };

  const assignModelToTeam = async (modelId: string, teamId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      // In a real app, this would make an API call to assign the model to the team
      console.log(`Assigned model ${modelId} to team ${teamId}`);
    } catch (err) {
      setError('Failed to assign model to team');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getModelsByCategory = (category: string) => {
    return models.filter(model => model.category === category);
  };

  const getAvailableModels = () => {
    return models.filter(model => model.status === 'available');
  };

  const searchModels = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return models.filter(model =>
      model.name.toLowerCase().includes(lowercaseQuery) ||
      model.provider.toLowerCase().includes(lowercaseQuery) ||
      model.description.toLowerCase().includes(lowercaseQuery) ||
      model.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    );
  };

  useEffect(() => {
    fetchModels();
  }, []);

  return {
    models,
    isLoading,
    error,
    fetchModels,
    assignModelToTeam,
    getModelsByCategory,
    getAvailableModels,
    searchModels,
  };
}