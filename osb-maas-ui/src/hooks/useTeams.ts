import { useState, useEffect } from 'react';

export interface Team {
  id: string;
  name: string;
  budget: number;
  spent: number;
  members: number;
  created: string;
  models: string[];
}

// Mock API functions
const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Production Team',
    budget: 5000,
    spent: 2450,
    members: 8,
    created: '2024-01-15',
    models: ['gpt-4-turbo', 'claude-3-opus']
  },
  {
    id: '2',
    name: 'Development Team', 
    budget: 2000,
    spent: 750,
    members: 5,
    created: '2024-01-20',
    models: ['llama-2-70b', 'mistral-8x7b']
  },
  {
    id: '3',
    name: 'Research Team',
    budget: 3000,
    spent: 1200,
    members: 3,
    created: '2024-02-01',
    models: ['gpt-4-turbo', 'claude-3-opus', 'llama-2-70b']
  },
];

export function useTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTeams = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Mock API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setTeams(mockTeams);
    } catch (err) {
      setError('Failed to fetch teams');
    } finally {
      setIsLoading(false);
    }
  };

  const createTeam = async (teamData: Omit<Team, 'id' | 'created'>) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const newTeam: Team = {
        ...teamData,
        id: Date.now().toString(),
        created: new Date().toISOString().split('T')[0],
      };
      setTeams(prev => [newTeam, ...prev]);
      return newTeam;
    } catch (err) {
      setError('Failed to create team');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateTeam = async (id: string, updates: Partial<Team>) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setTeams(prev => prev.map(team => 
        team.id === id ? { ...team, ...updates } : team
      ));
    } catch (err) {
      setError('Failed to update team');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTeam = async (id: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setTeams(prev => prev.filter(team => team.id !== id));
    } catch (err) {
      setError('Failed to delete team');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return {
    teams,
    isLoading,
    error,
    fetchTeams,
    createTeam,
    updateTeam,
    deleteTeam,
  };
}