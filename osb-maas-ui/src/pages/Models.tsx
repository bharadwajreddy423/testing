import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Cpu, Zap, DollarSign, CheckCircle } from "lucide-react";

interface Model {
  id: string;
  name: string;
  provider: string;
  description: string;
  inputPrice: number;
  outputPrice: number;
  status: 'available' | 'deploying' | 'maintenance';
  contextLength: number;
  category: string;
}

const models: Model[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Most capable GPT-4 model with improved efficiency',
    inputPrice: 0.01,
    outputPrice: 0.03,
    status: 'available',
    contextLength: 128000,
    category: 'Large Language Model'
  },
  {
    id: 'claude-3-opus',
    name: 'Claude-3 Opus',
    provider: 'Anthropic',
    description: 'Most powerful model for highly complex tasks',
    inputPrice: 0.015,
    outputPrice: 0.075,
    status: 'available',
    contextLength: 200000,
    category: 'Large Language Model'
  },
  {
    id: 'llama-2-70b',
    name: 'Llama-2 70B',
    provider: 'Meta',
    description: 'Open source large language model',
    inputPrice: 0.0007,
    outputPrice: 0.0009,
    status: 'available',
    contextLength: 4096,
    category: 'Open Source'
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
    category: 'Mixture of Experts'
  },
];

export default function Models() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", ...Array.from(new Set(models.map(m => m.category)))];
  
  const filteredModels = models.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || model.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-success text-success-foreground">Available</Badge>;
      case 'deploying':
        return <Badge variant="secondary">Deploying</Badge>;
      case 'maintenance':
        return <Badge variant="destructive">Maintenance</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Model Catalog
          </h1>
          <p className="text-muted-foreground mt-1">
            Browse and deploy AI models from leading providers
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90">
          <Zap className="w-4 h-4 mr-2" />
          Deploy Custom Model
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search models..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-muted/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModels.map((model) => (
          <Card key={model.id} className="bg-gradient-surface shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{model.name}</CardTitle>
                {getStatusBadge(model.status)}
              </div>
              <p className="text-sm text-muted-foreground">{model.provider}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{model.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Input</span>
                  <span className="font-medium">${model.inputPrice}/1K tokens</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Output</span>
                  <span className="font-medium">${model.outputPrice}/1K tokens</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Context</span>
                  <span className="font-medium">{model.contextLength.toLocaleString()} tokens</span>
                </div>
              </div>

              <Badge variant="outline" className="w-fit">
                {model.category}
              </Badge>

              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1 bg-gradient-primary hover:opacity-90"
                  disabled={model.status !== 'available'}
                >
                  {model.status === 'available' ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Use Model
                    </>
                  ) : model.status === 'deploying' ? (
                    'Deploying...'
                  ) : (
                    'Unavailable'
                  )}
                </Button>
                <Button variant="outline" size="sm">
                  <Cpu className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredModels.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Cpu className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No models found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}