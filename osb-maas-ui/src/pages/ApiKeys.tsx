import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Key, 
  Plus, 
  MoreVertical, 
  Copy, 
  RotateCw, 
  Trash2, 
  Calendar,
  Loader2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useApiKeys } from "@/hooks/useApiKeys";

export default function ApiKeys() {
  const { apiKeys, isLoading, createApiKey, rotateApiKey, deleteApiKey } = useApiKeys();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyDescription, setNewKeyDescription] = useState("");
  const [newlyCreatedKey, setNewlyCreatedKey] = useState<string | null>(null);
  const { toast } = useToast();

  const copyKey = (key: string) => {
    const fullKey = key.includes('...') ? key : key; // In real app, get full key
    navigator.clipboard.writeText(fullKey);
    toast({
      title: "Copied to clipboard",
      description: "API key has been copied to your clipboard.",
    });
  };

  const handleRotateKey = async (keyId: string) => {
    try {
      await rotateApiKey(keyId);
      toast({
        title: "Key rotated",
        description: "API key has been rotated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to rotate API key.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteKey = async (keyId: string) => {
    try {
      await deleteApiKey(keyId);
      toast({
        title: "Key deleted",
        description: "API key has been deleted successfully.",
        variant: "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete API key.",
        variant: "destructive",
      });
    }
  };

  const handleCreateKey = async () => {
    if (!newKeyName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a key name.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createApiKey({
        name: newKeyName,
        teamId: '1', // In real app, get from current team context
        permissions: ['models:read', 'inference:write']
      });
      
      setShowCreateDialog(false);
      setNewKeyName("");
      setNewKeyDescription("");
      
      toast({
        title: "API key created",
        description: "New API key has been created successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create API key.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            API Keys
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your API keys for accessing AI models
          </p>
        </div>
        
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" />
              Create Key
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New API Key</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="keyName">Key Name</Label>
                <Input 
                  id="keyName" 
                  placeholder="Enter a descriptive name"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea 
                  id="description" 
                  placeholder="What will this key be used for?"
                  value={newKeyDescription}
                  onChange={(e) => setNewKeyDescription(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateKey} 
                  className="bg-gradient-primary"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Key'
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* API Keys List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          apiKeys.map((apiKey) => (
          <Card key={apiKey.id} className="bg-gradient-surface shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{apiKey.name}</h3>
                    <Badge 
                      variant={apiKey.status === 'active' ? 'default' : 'secondary'}
                      className={apiKey.status === 'active' ? 'bg-success' : ''}
                    >
                      {apiKey.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <Key className="w-4 h-4 text-muted-foreground" />
                    <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                      sk-...{apiKey.key.slice(-4)}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyKey(`sk-...${apiKey.key.slice(-4)}`)}
                      disabled
                      className="opacity-50 cursor-not-allowed"
                      title="API keys are encrypted for security"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Last used</span>
                      <p className="font-medium">{apiKey.lastUsed}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Requests</span>
                      <p className="font-medium">{apiKey.requests.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Created</span>
                      <p className="font-medium flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {apiKey.created}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Permissions</span>
                      <p className="font-medium">{apiKey.permissions.length} scopes</p>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleRotateKey(apiKey.id)} disabled={isLoading}>
                      <RotateCw className="w-4 h-4 mr-2" />
                      Rotate Key
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDeleteKey(apiKey.id)} className="text-destructive" disabled={isLoading}>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Key
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))
        )}
      </div>

      {apiKeys.length === 0 && !isLoading && (
        <Card className="text-center py-12">
          <CardContent>
            <Key className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No API keys</h3>
            <p className="text-muted-foreground mb-4">
              Create your first API key to start using our models.
            </p>
            <Button onClick={() => setShowCreateDialog(true)} className="bg-gradient-primary">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Key
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}