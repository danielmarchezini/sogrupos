import { useState, useEffect } from "react";
import Header from "@/components/Header";
import GroupCard from "@/components/GroupCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, TrendingUp, Sparkles, BookOpen } from "lucide-react";
import { mockGroups, mockCategories, mockBlogPosts } from "@/lib/mockData";
import { Link } from "react-router-dom";
import { SeoHead } from "@/components/SeoHead";
import { SITE_URL, generateWebSiteSchema } from "@/lib/seo";
import { trackEvent } from "@/hooks/useGoogleAnalytics";
import { useGroups } from "@/contexts/GroupsContext";
import { useAuth } from "@/contexts/AuthContext";
import { useGroupRotation } from "@/hooks/useGroupRotation";
import { useBoostExpirationNotifier } from "@/hooks/useBoostExpirationNotifier";

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { groups, incrementViews } = useGroups();
  const { user } = useAuth();

  // Use expiration notifier
  useBoostExpirationNotifier(groups, user?.id);

  // Filtrar grupos
  const boostedGroups = groups.filter((g) => {
    const now = new Date();
    const expiresAt = g.boost_expires_at ? new Date(g.boost_expires_at) : null;
    return g.is_boosted && expiresAt && expiresAt > now;
  });

  const regularGroups = groups.filter((g) => {
    const now = new Date();
    const expiresAt = g.boost_expires_at ? new Date(g.boost_expires_at) : null;
    return !g.is_boosted || !expiresAt || expiresAt <= now;
  });

  const filteredBoosted = boostedGroups.filter((group) => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || group.category_id === selectedCategory;
    return matchesSearch && matchesCategory && group.status === 'approved';
  });

  // Use rotation for boosted groups (max 6 visible)
  const rotatedBoosted = useGroupRotation(filteredBoosted, 6, 30000);

  // Track views when groups are displayed
  useEffect(() => {
    rotatedBoosted.forEach(group => {
      incrementViews(group.id);
    });
  }, [rotatedBoosted.map(g => g.id).join(',')]);


  const filteredRegular = regularGroups.filter((group) => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || group.category_id === selectedCategory;
    return matchesSearch && matchesCategory && group.status === 'approved';
  });

  const schema = generateWebSiteSchema();

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Só Grupos TOP - Descubra os Melhores Grupos do WhatsApp, Telegram e Discord"
        description="Encontre e participe das melhores comunidades no WhatsApp, Telegram e Discord. Milhares de grupos organizados por categoria. Cadastre seu grupo gratuitamente!"
        keywords="grupos whatsapp, grupos telegram, grupos discord, comunidades online, cadastrar grupo, grupos brasil, divulgar grupo"
        canonical={SITE_URL}
        schemaData={schema}
      />
      
      <Header />

      {/* Hero Section */}
      <section className="gradient-primary py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Descubra os Melhores Grupos
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Encontre e participe de comunidades incríveis no WhatsApp, Telegram e Discord
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/create-group">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Cadastrar Grupo
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30" asChild>
                <Link to="/plans">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Ver Planos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <Card className="shadow-2xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Buscar grupos..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if (e.target.value.length > 2) {
                      trackEvent("search", { search_term: e.target.value });
                    }
                  }}
                />
              </div>
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
                <TabsList className="grid grid-cols-4 md:grid-cols-5 gap-1 h-auto p-1">
                  <TabsTrigger value="all" className="text-xs">Todos</TabsTrigger>
                  {mockCategories.slice(0, 4).map((cat) => (
                    <TabsTrigger key={cat.id} value={cat.id} className="text-xs">
                      {cat.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Boosted Groups Section */}
      {filteredBoosted.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="gradient-accent rounded-lg p-2">
              <TrendingUp className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Grupos em Destaque</h2>
              <p className="text-muted-foreground">Grupos impulsionados pela comunidade</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rotatedBoosted.map((group) => (
              <GroupCard key={group.id} group={group as any} />
            ))}
          </div>
          {filteredBoosted.length > 6 && (
            <p className="text-center text-sm text-muted-foreground mt-4">
              Mostrando 6 de {filteredBoosted.length} grupos em destaque (rotação a cada 30s)
            </p>
          )}
        </section>
      )}

      {/* Regular Groups Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-3xl font-bold">Todos os Grupos</h2>
          <Badge variant="secondary">{filteredRegular.length}</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRegular.map((group) => (
            <GroupCard key={group.id} group={group as any} />
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="gradient-primary rounded-lg p-2">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Últimas do Blog</h2>
              <p className="text-muted-foreground">Dicas e estratégias para seus grupos</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockBlogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden card-hover">
                <div className="flex flex-col md:flex-row">
                  <div className="h-48 md:h-auto md:w-48 overflow-hidden">
                    <img
                      src={post.image_url}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-xl font-bold mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <Button variant="link" className="p-0" asChild>
                      <Link to={`/blog/${post.slug}`}>Ler mais →</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link to="/blog">Ver todos os posts</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Só Grupos TOP. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
