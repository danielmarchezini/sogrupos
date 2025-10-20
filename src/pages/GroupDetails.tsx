import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import GroupCard from "@/components/GroupCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MessageCircle, Send, Hash, Users, Shield, ExternalLink } from "lucide-react";
import { mockGroups } from "@/lib/mockData";
import { SeoHead } from "@/components/SeoHead";
import { ShareButtons } from "@/components/ShareButtons";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SITE_URL, generateArticleSchema } from "@/lib/seo";
import { trackEvent } from "@/hooks/useGoogleAnalytics";
import { trackPixelEvent } from "@/hooks/useFacebookPixel";

const GroupDetails = () => {
  const { slug } = useParams();
  const group = mockGroups.find((g) => g.slug === slug);

  if (!group) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Grupo não encontrado</h1>
          <Button asChild>
            <Link to="/">Voltar para Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getGroupIcon = () => {
    switch (group.group_type) {
      case 'whatsapp':
        return { icon: MessageCircle, label: 'WhatsApp' };
      case 'telegram':
        return { icon: Send, label: 'Telegram' };
      case 'discord':
        return { icon: Hash, label: 'Discord' };
      default:
        return { icon: MessageCircle, label: 'Outro' };
    }
  };

  const { icon: GroupIcon, label: groupTypeLabel } = getGroupIcon();

  // Related groups
  const relatedGroups = mockGroups
    .filter((g) => g.category_id === group.category_id && g.id !== group.id)
    .slice(0, 3);

  const groupUrl = `${SITE_URL}/grupo-whats/${group.slug}`;
  const categoryName = group.category?.name || "Grupo";
  
  const schema = generateArticleSchema({
    headline: group.name,
    description: group.description,
    image: group.image_url,
    datePublished: group.created_at,
  });

  const handleEnterGroup = () => {
    trackEvent("click_group", {
      group_name: group.name,
      category: categoryName,
      group_type: group.group_type,
    });
    trackPixelEvent("ViewContent", {
      content_name: group.name,
      content_category: categoryName,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={`${group.name} - Grupo de ${categoryName}`}
        description={`${group.description.substring(0, 155)} - Entre agora no grupo e participe da comunidade!`}
        keywords={`${categoryName}, grupo ${group.group_type}, ${group.name}, grupos brasil, comunidade`}
        ogImage={group.image_url}
        ogType="article"
        canonical={groupUrl}
        publishedTime={group.created_at}
        schemaData={schema}
      />
      <Header />

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: categoryName, href: `/?category=${group.category_id}` },
            { label: group.name },
          ]}
        />

        <Button variant="ghost" className="mb-6" asChild>
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Group Image */}
            <Card className="overflow-hidden">
              <div className="h-96 w-full overflow-hidden">
                <img
                  src={group.image_url}
                  alt={group.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </Card>

            {/* Group Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{group.category.name}</Badge>
                      <Badge variant="outline">
                        <GroupIcon className="mr-1 h-3 w-3" />
                        {groupTypeLabel}
                      </Badge>
                      {group.is_boosted && (
                        <Badge className="gradient-accent">Destaque</Badge>
                      )}
                    </div>
                    <CardTitle className="text-3xl">{group.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Descrição</h3>
                  <p className="text-muted-foreground">{group.description}</p>
                </div>

                {(group.rules || group.predefined_rules.length > 0) && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center">
                        <Shield className="mr-2 h-5 w-5 text-primary" />
                        Regras do Grupo
                      </h3>
                      <ul className="space-y-2">
                        {group.predefined_rules.map((rule, index) => (
                          <li key={index} className="flex items-start">
                            <span className="mr-2 text-primary">•</span>
                            <span className="text-sm text-muted-foreground">{rule}</span>
                          </li>
                        ))}
                        {group.rules && (
                          <li className="flex items-start">
                            <span className="mr-2 text-primary">•</span>
                            <span className="text-sm text-muted-foreground">{group.rules}</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </>
                )}

                <Separator />

                {/* Share Buttons */}
                <div>
                  <ShareButtons
                    url={groupUrl}
                    title={group.name}
                    description={group.description}
                  />
                </div>

                <Separator />

                <Button size="lg" className="w-full" asChild onClick={handleEnterGroup}>
                  <a href={group.invite_link} target="_blank" rel="noopener noreferrer">
                    <Users className="mr-2 h-5 w-5" />
                    Entrar no Grupo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Plataforma</p>
                  <div className="flex items-center">
                    <GroupIcon className="mr-2 h-4 w-4" />
                    <span className="font-medium">{groupTypeLabel}</span>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Categoria</p>
                  <Badge>{group.category.name}</Badge>
                </div>
              </CardContent>
            </Card>

            {relatedGroups.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Grupos Relacionados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedGroups.map((relatedGroup) => (
                    <Link
                      key={relatedGroup.id}
                      to={`/grupo-whats/${relatedGroup.slug}`}
                      className="block group"
                    >
                      <div className="flex gap-3">
                        <img
                          src={relatedGroup.image_url}
                          alt={relatedGroup.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
                            {relatedGroup.name}
                          </h4>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {relatedGroup.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Só Grupos TOP. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default GroupDetails;
