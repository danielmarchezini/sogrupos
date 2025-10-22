import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useGroups } from "@/contexts/GroupsContext";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { mockCategories } from "@/lib/mockData";
import { Upload, ArrowLeft } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { SeoHead } from "@/components/SeoHead";
import { SITE_URL } from "@/lib/seo";
import { trackEvent } from "@/hooks/useGoogleAnalytics";
import { trackPixelEvent } from "@/hooks/useFacebookPixel";

const predefinedRules = [
  "Proibido conteúdo adulto",
  "Proibido conteúdo agressivo",
  "Proibido uso de palavrões",
  "Proibido menor idade",
  "Proibido enviar links",
  "Proibido invadir pv",
  "Proibido números estrangeiros",
  "Probido enviar compactados",
  "Proibido floodar"
];

const CreateGroup = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { addGroup } = useGroups();
  const [imagePreview, setImagePreview] = useState<string>("");
  const [selectedRules, setSelectedRules] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_id: "",
    group_type: "",
    invite_link: "",
    custom_rules: "",
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, isLoading, navigate]);

  // Show loading while checking auth
  if (isLoading || !user) {
    return null;
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRuleToggle = (rule: string) => {
    setSelectedRules(prev =>
      prev.includes(rule) ? prev.filter(r => r !== rule) : [...prev, rule]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.category_id || 
        !formData.group_type || !formData.invite_link || !imagePreview) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    const slug = formData.name.toLowerCase().replace(/\s+/g, '-');
    
    addGroup({
      user_id: user!.id,
      name: formData.name,
      slug,
      description: formData.description,
      category_id: formData.category_id,
      category: { name: '' }, // Will be populated from context
      group_type: formData.group_type as 'whatsapp' | 'telegram' | 'discord' | 'other',
      invite_link: formData.invite_link,
      image_url: imagePreview,
      is_boosted: false,
      rules: formData.custom_rules,
      predefined_rules: selectedRules,
    });
    
    trackEvent("create_group", { 
      category: formData.category_id,
      group_type: formData.group_type 
    });
    trackPixelEvent("Lead", { content_name: formData.name });
    
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Cadastrar Grupo Grátis"
        description="Cadastre seu grupo do WhatsApp, Telegram ou Discord gratuitamente e alcance milhares de pessoas interessadas. Comece agora mesmo!"
        keywords="cadastrar grupo, criar grupo, divulgar grupo whatsapp, divulgar telegram, cadastro gratuito"
        canonical={`${SITE_URL}/create-group`}
      />
      
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Criar Novo Grupo</CardTitle>
            <CardDescription>
              Preencha as informações do seu grupo. Após a criação, ele será enviado para aprovação.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Imagem */}
              <div className="space-y-2">
                <Label htmlFor="image">Imagem do Grupo *</Label>
                <div className="flex flex-col items-center gap-4">
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full max-w-xs h-48 object-cover rounded-lg"
                    />
                  )}
                  <div className="relative w-full">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="cursor-pointer"
                    />
                    <Upload className="absolute right-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Nome */}
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Grupo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Dicas de Marketing Digital"
                  required
                />
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="description">Descrição *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva seu grupo..."
                  rows={4}
                  required
                />
              </div>

              {/* Categoria e Tipo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoria *</Label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(value) => setFormData({ ...formData, category_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockCategories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Grupo *</Label>
                  <Select
                    value={formData.group_type}
                    onValueChange={(value) => setFormData({ ...formData, group_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="telegram">Telegram</SelectItem>
                      <SelectItem value="discord">Discord</SelectItem>
                      <SelectItem value="other">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Link de Convite */}
              <div className="space-y-2">
                <Label htmlFor="invite_link">Link de Convite *</Label>
                <Input
                  id="invite_link"
                  type="url"
                  value={formData.invite_link}
                  onChange={(e) => setFormData({ ...formData, invite_link: e.target.value })}
                  placeholder="https://chat.whatsapp.com/..."
                  required
                />
              </div>

              {/* Regras Pré-definidas */}
              <div className="space-y-3">
                <Label>Regras do Grupo</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {predefinedRules.map((rule) => (
                    <div key={rule} className="flex items-center space-x-2">
                      <Checkbox
                        id={rule}
                        checked={selectedRules.includes(rule)}
                        onCheckedChange={() => handleRuleToggle(rule)}
                      />
                      <label
                        htmlFor={rule}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {rule}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regras Customizadas */}
              <div className="space-y-2">
                <Label htmlFor="custom_rules">Regras Adicionais (opcional)</Label>
                <Textarea
                  id="custom_rules"
                  value={formData.custom_rules}
                  onChange={(e) => setFormData({ ...formData, custom_rules: e.target.value })}
                  placeholder="Adicione regras personalizadas..."
                  rows={3}
                />
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 gradient-primary">
                  Criar Grupo
                </Button>
                <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreateGroup;
