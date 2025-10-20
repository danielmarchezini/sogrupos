import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { mockSeoSettings } from "@/lib/mockData";
import { ExternalLink, Save, FileText, BarChart, Globe, Settings } from "lucide-react";

const AdminSeo = () => {
  const [seoSettings, setSeoSettings] = useState(mockSeoSettings);

  const handleSave = () => {
    // Simula salvamento
    toast.success("Configurações de SEO salvas com sucesso!");
    console.log("Configurações SEO:", seoSettings);
  };

  const handleTestSitemap = () => {
    window.open("/sitemap.xml", "_blank");
  };

  const handleTestRobots = () => {
    window.open("/robots.txt", "_blank");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Configurações de SEO</h2>
        <p className="text-muted-foreground">
          Gerencie todas as configurações de otimização para mecanismos de busca
        </p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Geral
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart className="h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="meta" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Meta Tags
          </TabsTrigger>
          <TabsTrigger value="robots" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Robots/Sitemap
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Configurações Gerais do Site</CardTitle>
              <CardDescription>
                Defina o título, descrição e palavras-chave principais do site
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="site-title">Título do Site</Label>
                <Input
                  id="site-title"
                  value={seoSettings.site_title}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, site_title: e.target.value })
                  }
                  placeholder="Nome do seu site"
                />
                <p className="text-sm text-muted-foreground">
                  Máximo de 60 caracteres. Aparece na aba do navegador e nos resultados de busca.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="site-description">Descrição do Site</Label>
                <Textarea
                  id="site-description"
                  value={seoSettings.site_description}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, site_description: e.target.value })
                  }
                  placeholder="Descreva seu site em poucas palavras"
                  rows={3}
                />
                <p className="text-sm text-muted-foreground">
                  Máximo de 160 caracteres. Aparece nos resultados de busca do Google.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="site-keywords">Palavras-chave</Label>
                <Input
                  id="site-keywords"
                  value={seoSettings.site_keywords}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, site_keywords: e.target.value })
                  }
                  placeholder="palavra1, palavra2, palavra3"
                />
                <p className="text-sm text-muted-foreground">
                  Separe as palavras-chave por vírgula.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="og-image">Imagem Open Graph (URL)</Label>
                <Input
                  id="og-image"
                  value={seoSettings.og_image}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, og_image: e.target.value })
                  }
                  placeholder="https://exemplo.com/imagem.jpg"
                />
                <p className="text-sm text-muted-foreground">
                  Imagem que aparece ao compartilhar em redes sociais. Tamanho recomendado: 1200x630px
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Settings */}
        <TabsContent value="analytics" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Google Analytics 4</CardTitle>
              <CardDescription>
                Configure o rastreamento do Google Analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ga-id">Measurement ID do Google Analytics</Label>
                <Input
                  id="ga-id"
                  value={seoSettings.google_analytics_id}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, google_analytics_id: e.target.value })
                  }
                  placeholder="G-XXXXXXXXXX"
                />
                <p className="text-sm text-muted-foreground">
                  Encontre em: Google Analytics → Admin → Fluxos de dados → Detalhes do fluxo
                </p>
                {seoSettings.google_analytics_id ? (
                  <Badge variant="default" className="mt-2">Ativo</Badge>
                ) : (
                  <Badge variant="secondary" className="mt-2">Inativo</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Facebook Pixel</CardTitle>
              <CardDescription>
                Configure o rastreamento do Facebook Pixel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fb-pixel">ID do Facebook Pixel</Label>
                <Input
                  id="fb-pixel"
                  value={seoSettings.facebook_pixel_id}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, facebook_pixel_id: e.target.value })
                  }
                  placeholder="XXXXXXXXXXXXXXXXX"
                />
                <p className="text-sm text-muted-foreground">
                  Encontre em: Gerenciador de Eventos do Facebook → Fontes de dados → Pixels
                </p>
                {seoSettings.facebook_pixel_id ? (
                  <Badge variant="default" className="mt-2">Ativo</Badge>
                ) : (
                  <Badge variant="secondary" className="mt-2">Inativo</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Google Search Console</CardTitle>
              <CardDescription>
                Verifique a propriedade do site no Google Search Console
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gsc-verification">Código de Verificação</Label>
                <Input
                  id="gsc-verification"
                  value={seoSettings.google_search_console_verification}
                  onChange={(e) =>
                    setSeoSettings({
                      ...seoSettings,
                      google_search_console_verification: e.target.value,
                    })
                  }
                  placeholder="código-de-verificação"
                />
                <p className="text-sm text-muted-foreground">
                  Método de verificação por meta tag HTML. Cole apenas o código de verificação.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Meta Tags Settings */}
        <TabsContent value="meta" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Meta Tags Sociais</CardTitle>
              <CardDescription>
                Controle como seu site aparece ao ser compartilhado em redes sociais
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Preview de Compartilhamento</h4>
                <div className="border rounded-lg p-4 bg-background">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 bg-primary/20 rounded flex-shrink-0 flex items-center justify-center">
                      <Globe className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-sm mb-1">{seoSettings.site_title}</h5>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {seoSettings.site_description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">sogrupos.com.br</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Ferramentas de Teste</Label>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      window.open(
                        "https://developers.facebook.com/tools/debug/",
                        "_blank"
                      )
                    }
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Facebook Debugger
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      window.open(
                        "https://cards-dev.twitter.com/validator",
                        "_blank"
                      )
                    }
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Twitter Validator
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      window.open(
                        "https://search.google.com/test/rich-results",
                        "_blank"
                      )
                    }
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Rich Results Test
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Robots & Sitemap Settings */}
        <TabsContent value="robots" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Robots.txt</CardTitle>
              <CardDescription>
                Configure quais páginas os mecanismos de busca podem rastrear
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="robots-txt">Conteúdo do robots.txt</Label>
                <Textarea
                  id="robots-txt"
                  value={seoSettings.robots_txt_content}
                  onChange={(e) =>
                    setSeoSettings({ ...seoSettings, robots_txt_content: e.target.value })
                  }
                  rows={10}
                  className="font-mono text-sm"
                />
              </div>
              <Button variant="outline" onClick={handleTestRobots}>
                <ExternalLink className="h-4 w-4 mr-2" />
                Testar robots.txt
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sitemap.xml</CardTitle>
              <CardDescription>
                O sitemap é gerado automaticamente com todos os grupos e posts do blog
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm mb-2">
                  O sitemap inclui automaticamente:
                </p>
                <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                  <li>Página inicial</li>
                  <li>Páginas estáticas (Blog, Planos, Criar Grupo)</li>
                  <li>Todos os grupos aprovados</li>
                  <li>Todos os posts publicados do blog</li>
                </ul>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleTestSitemap}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visualizar sitemap.xml
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    window.open(
                      "https://search.google.com/search-console",
                      "_blank"
                    )
                  }
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Enviar ao Google Search Console
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          <Save className="h-4 w-4 mr-2" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
};

export default AdminSeo;
