import Keycloak from 'keycloak-js';

export interface KeycloakConfig {
  url: string;
  realm: string;
  clientId: string;
}

export interface KeycloakUser {
  id: string;
  username: string;
  email: string;
  name: string;
  roles: string[];
}

export interface TokenObject {
  refreshToken: string | null;
  accessToken: string;
  refreshTokenExpires: number;
  accessTokenExpires: number;
  iat: number;
  exp: number;
  jti: string;
  tokenParsed: any;
}

class KeycloakService {
  private config: KeycloakConfig;
  private keycloak: Keycloak;

  constructor() {
    this.config = {
      url: import.meta.env.VITE_KEYCLOAK_URL || 'https://iam.phoenix-systems.ch/',
      realm: import.meta.env.VITE_KEYCLOAK_REALM || 'kvant-test',
      clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'concierge'
    };
    
    this.keycloak = new Keycloak(this.config);
  }

  async init(): Promise<boolean> {
    try {
      console.log('Initializing Keycloak with config:', this.config);
      console.log('Current URL:', window.location.href);
      console.log('URL hash:', window.location.hash);
      console.log('URL has code param:', window.location.hash.includes('code='));
      console.log('URL has state param:', window.location.hash.includes('state='));
      
      const authenticated = await this.keycloak.init({ 
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
        checkLoginIframe: false,
        pkceMethod: 'S256'
      });
      
      console.log('Keycloak init result:', authenticated);
      console.log('Keycloak authenticated:', this.keycloak.authenticated);
      console.log('Keycloak token:', !!this.keycloak.token);
      
      if (authenticated) {
        console.log('User authenticated via Keycloak');
        console.log('Token parsed:', this.keycloak.tokenParsed);
        this.setupTokenRefresh();
        
        // Add token to window object for external access
        this.setTokenOnWindow();
        
        // If we're on the login page after successful auth, redirect to home
        if (window.location.pathname === '/login') {
          console.log('Authenticated user on login page, redirecting...');
          window.history.replaceState({}, '', '/');
        }
      }
      
      return authenticated;
    } catch (error) {
      console.error('Keycloak initialization failed:', error);
      return false;
    }
  }

  private setupTokenRefresh(): void {
    setInterval(async () => {
      try {
        const refreshed = await this.keycloak.updateToken(30);
        if (refreshed) {
          // Update token on window object when refreshed
          this.setTokenOnWindow();
        }
      } catch (error) {
        console.error('Token refresh failed:', error);
      }
    }, 60000); // Check every minute
  }

  private setTokenOnWindow(): void {
    try {
      const tokenObject = this.getTokenObject();
      if (tokenObject) {
        // Add comprehensive token object to window as _token_
        (window as any)._token_ = tokenObject;
        console.log('Token object set on window._token_');
      }
    } catch (error) {
      console.error('Failed to set token on window:', error);
    }
  }

  private clearTokenFromWindow(): void {
    try {
      delete (window as any)._token_;
      console.log('Token cleared from window._token_');
    } catch (error) {
      console.error('Failed to clear token from window:', error);
    }
  }

  async login(): Promise<void> {
    try {
      const redirectUri = `${window.location.origin}/`;
      console.log('Starting Keycloak login with redirect URI:', redirectUri);
      
      await this.keycloak.login({
        redirectUri: redirectUri
      });
    } catch (error) {
      console.error('Keycloak login failed:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      // Clear token from window object before logout
      this.clearTokenFromWindow();
      
      await this.keycloak.logout({
        redirectUri: window.location.origin
      });
    } catch (error) {
      console.error('Keycloak logout failed:', error);
      // Still clear token from window even if logout fails
      this.clearTokenFromWindow();
      throw error;
    }
  }

  isAuthenticated(): boolean {
    return this.keycloak?.authenticated || false;
  }

  getToken(): string | null {
    return this.keycloak?.token || null;
  }

  getTokenObject(): TokenObject | null {
    if (!this.keycloak?.token || !this.keycloak?.authenticated) {
      return null;
    }

    try {
      const tokenParsed = this.keycloak.tokenParsed;
      const refreshTokenParsed = this.keycloak.refreshTokenParsed;
      
      return {
        refreshToken: this.keycloak.refreshToken || null,
        accessToken: this.keycloak.token,
        refreshTokenExpires: refreshTokenParsed?.exp ? refreshTokenParsed.exp * 1000 : 0,
        accessTokenExpires: tokenParsed?.exp ? tokenParsed.exp * 1000 : 0,
        iat: tokenParsed?.iat || 0,
        exp: tokenParsed?.exp || 0,
        jti: tokenParsed?.jti || '',
        tokenParsed: tokenParsed || {}
      };
    } catch (error) {
      console.error('Failed to create token object:', error);
      return null;
    }
  }

  getUserInfo(): KeycloakUser | null {
    if (!this.keycloak?.tokenParsed) {
      return null;
    }

    const tokenParsed = this.keycloak.tokenParsed;
    return {
      id: tokenParsed.sub || '',
      username: tokenParsed.preferred_username || tokenParsed.email || '',
      email: tokenParsed.email || '',
      name: tokenParsed.name || tokenParsed.preferred_username || '',
      roles: tokenParsed.realm_access?.roles || []
    };
  }

  hasRole(role: string): boolean {
    return this.keycloak?.hasRealmRole(role) || false;
  }

  async refreshToken(): Promise<boolean> {
    try {
      const refreshed = await this.keycloak.updateToken(30);
      return refreshed;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }
}

export const keycloakService = new KeycloakService();