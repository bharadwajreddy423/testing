import { useState, useEffect } from 'react';

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  teamId: string;
  status: 'active' | 'inactive';
  lastUsed: string;
  requests: number;
  created: string;
  permissions: string[];
}

// Mock API keys data - only production keys
const mockApiKeys: ApiKey[] = [
  {
    id: '1',
    name: 'Production API Key',
    key: 'sk-prod-1234567890abcdef1234567890abcdef',
    teamId: '1',
    status: 'active',
    lastUsed: '2 hours ago',
    requests: 12500,
    created: '2024-01-15',
    permissions: ['models:read', 'inference:write']
  },
  {
    id: '2',
    name: 'Production Backup',
    key: 'sk-prod-backup-abcdef1234567890abcdef1234',
    teamId: '1',
    status: 'active',
    lastUsed: '1 day ago',
    requests: 850,
    created: '2024-01-10',
    permissions: ['models:read', 'inference:write']
  },
];

export function useApiKeys() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApiKeys = async (teamId?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const filteredKeys = teamId 
        ? mockApiKeys.filter(key => key.teamId === teamId)
        : mockApiKeys;
      
      setApiKeys(filteredKeys);
    } catch (err) {
      setError('Failed to fetch API keys');
    } finally {
      setIsLoading(false);
    }
  };

  const createApiKey = async (keyData: {
    name: string;
    teamId: string;
    permissions: string[];
  }) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const newKey: ApiKey = {
        id: Date.now().toString(),
        key: `sk-${keyData.name.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substring(2, 34)}`,
        status: 'active',
        lastUsed: 'Never',
        requests: 0,
        created: new Date().toISOString().split('T')[0],
        ...keyData,
      };
      
      setApiKeys(prev => [newKey, ...prev]);
      return newKey;
    } catch (err) {
      setError('Failed to create API key');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const rotateApiKey = async (keyId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setApiKeys(prev => prev.map(key => 
        key.id === keyId 
          ? {
              ...key,
              key: `sk-rotated-${Math.random().toString(36).substring(2, 34)}`,
              lastUsed: 'Never'
            }
          : key
      ));
    } catch (err) {
      setError('Failed to rotate API key');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteApiKey = async (keyId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setApiKeys(prev => prev.filter(key => key.id !== keyId));
    } catch (err) {
      setError('Failed to delete API key');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateApiKeyStatus = async (keyId: string, status: 'active' | 'inactive') => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setApiKeys(prev => prev.map(key => 
        key.id === keyId ? { ...key, status } : key
      ));
    } catch (err) {
      setError('Failed to update API key status');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApiKeys();
  }, []);

  return {
    apiKeys,
    isLoading,
    error,
    fetchApiKeys,
    createApiKey,
    rotateApiKey,
    deleteApiKey,
    updateApiKeyStatus,
  };
}