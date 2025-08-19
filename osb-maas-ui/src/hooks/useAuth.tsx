import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { keycloakService, type KeycloakUser } from "@/services/keycloak";

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: 'admin' | 'developer' | 'viewer';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (user?: User) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Initialize Keycloak
    const initKeycloak = async () => {
      try {
        const authenticated = await keycloakService.init();
        console.log('Keycloak initialization result:', authenticated);
        
        if (authenticated) {
          const keycloakUser = keycloakService.getUserInfo();
          console.log('Keycloak user info:', keycloakUser);
          
          if (keycloakUser) {
            const role = mapKeycloakRolesToAppRole(keycloakUser.roles);
            const userData = {
              id: keycloakUser.id,
              username: keycloakUser.username,
              email: keycloakUser.email,
              name: keycloakUser.name,
              role
            };
            
            console.log('Setting user data:', userData);
            setUser(userData);
            
            // Store user data for persistence
            localStorage.setItem('KvantAI_user', JSON.stringify(userData));
            localStorage.setItem('KvantAI_token', keycloakService.getToken() || '');
          }
        } else {
          // Check if we have stored user data (for development fallback)
          const storedUser = localStorage.getItem('KvantAI_user');
          if (storedUser) {
            console.log('Using stored user data for fallback');
            setUser(JSON.parse(storedUser));
          }
        }
      } catch (error) {
        console.error('Keycloak initialization failed:', error);
        // Fallback to mock auth for development
        const storedUser = localStorage.getItem('KvantAI_user');
        if (storedUser) {
          console.log('Using stored user data after error');
          setUser(JSON.parse(storedUser));
        }
      } finally {
        setIsInitialized(true);
      }
    };

    initKeycloak();
  }, []);

  const mapKeycloakRolesToAppRole = (roles: string[]): 'admin' | 'developer' | 'viewer' => {
    // Map Keycloak roles to application roles
    // Update these role names to match your actual Keycloak realm roles
    if (roles.includes('admin') || roles.includes('kvant-admin') || roles.includes('realm-admin')) return 'admin';
    if (roles.includes('developer') || roles.includes('kvant-developer') || roles.includes('user')) return 'developer';
    return 'viewer';
  };

  const login = async (userData?: User) => {
    try {
      // If userData is provided, use fallback login (development mode)
      if (userData) {
        console.log('Using fallback login with provided user data');
        setUser(userData);
        localStorage.setItem('KvantAI_user', JSON.stringify(userData));
        localStorage.setItem('KvantAI_token', `mock_token_${userData.id}`);
        

        return;
      }

      // Otherwise, try Keycloak SSO
      if (keycloakService.isAuthenticated()) {
        // User is already authenticated via Keycloak
        const keycloakUser = keycloakService.getUserInfo();
        if (keycloakUser) {
          const role = mapKeycloakRolesToAppRole(keycloakUser.roles);
          const userData = {
            id: keycloakUser.id,
            username: keycloakUser.username,
            email: keycloakUser.email,
            name: keycloakUser.name,
            role
          };
          setUser(userData);
        }
      } else {
        // Redirect to Keycloak login
        await keycloakService.login();
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await keycloakService.logout();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
      // Fallback for development
      setUser(null);
      localStorage.removeItem('KvantAI_user');
      localStorage.removeItem('KvantAI_token');
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isInitialized,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}