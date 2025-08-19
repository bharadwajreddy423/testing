import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Cpu, Eye, EyeOff, Lock, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, isInitialized } = useAuth();

  // Debug URL parameters
  useEffect(() => {
    console.log('Login page loaded');
    console.log('Current URL:', window.location.href);
    console.log('URL search params:', window.location.search);
    console.log('Is initialized:', isInitialized, 'Is authenticated:', isAuthenticated);
  }, []);

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      const from = location.state?.from?.pathname || "/";
      console.log('User already authenticated, redirecting to:', from);
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, isInitialized, navigate, location.state?.from?.pathname]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login form submitted with:', { username, password });
    setIsLoading(true);
    
    try {
      // Fallback for development/testing - direct login without Keycloak
      if (username && password) {
        console.log('Attempting fallback login...');
        const userData = {
          id: "1",
          username,
          email: `${username}@company.com`,
          name: username === "admin" ? "Bharadwaj" : "Jane Smith",
          role: (username === "admin" ? "admin" : "developer") as "admin" | "developer" | "viewer",
        };
        console.log('User data to login:', userData);
        await login(userData);
        console.log('Login successful, navigating to dashboard...');
        navigate("/");
      } else {
        console.error('Username and password required');
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeycloakLogin = async () => {
    setIsLoading(true);
    try {
      console.log('Starting Keycloak login...');
      await login();
      // Note: after Keycloak login, the page will redirect, so this code may not run
      navigate("/");
    } catch (error) {
      console.error('Keycloak login failed:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo & Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <Cpu className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Welcome to KvantAI
          </h1>
          <p className="text-muted-foreground">
            Sign in to your Model-as-a-Service platform
          </p>
        </div>

        {/* Login Card */}
        <Card className="bg-gradient-surface shadow-lg border-border/50">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl">Sign in to your account</CardTitle>
            <p className="text-sm text-muted-foreground">
              Enter your credentials to access the platform
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleKeycloakLogin}
                className="w-full bg-gradient-primary hover:opacity-90 mb-4"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in with SSO"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with credentials (Dev only)
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                variant="outline"
                className="w-full mt-4"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in (Fallback)"}
              </Button>
            </form>

            <div className="mt-6">
              <Separator className="my-4" />
              <div className="text-center text-sm text-muted-foreground">
                <p>Demo Credentials:</p>
                <p className="mt-1">
                  <code className="bg-muted px-2 py-1 rounded text-xs">admin / password</code>
                  {" or "}
                  <code className="bg-muted px-2 py-1 rounded text-xs">user / password</code>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Powered by KvantAI Platform</p>
          <p className="mt-1">Enterprise Model-as-a-Service Solution</p>
        </div>
      </div>
    </div>
  );
}