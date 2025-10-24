import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useGroups } from "@/contexts/GroupsContext";
import Header from "@/components/Header";
import GroupCard from "@/components/GroupCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Plus, TrendingUp, Coins, Users, Settings, Eye, MousePointer } from "lucide-react";
import { toast } from "sonner";

import { SeoHead } from "@/components/SeoHead";
import { SITE_URL } from "@/lib/seo";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { getGroupsByUser, updateGroup } = useGroups();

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

  const userGroups = getGroupsByUser(user.id);

  const handleAutoRenewToggle = (groupId: string, currentValue: boolean) => {
    updateGroup(groupId, { auto_renew: !currentValue });
    toast.success(!currentValue ? 'Renovação automática ativada!' : 'Renovação automática desativada!');
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Dashboard"
        description="Gerencie seus grupos e acompanhe estatísticas."
        canonical={`${SITE_URL}/dashboard`}
        noindex={true}
        nofollow={true}
      />
      
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Bem-vindo, {user.full_name}!</h1>
          <p className="text-muted-foreground">Gerencie seus grupos e impulsione sua comunidade</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Créditos</CardTitle>
              <Coins className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.credits}</div>
              <p className="text-xs text-muted-foreground">
                <Link to="/credits" className="text-primary hover:underline">
                  Comprar mais
                </Link>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Meus Grupos</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userGroups.length}</div>
              <p className="text-xs text-muted-foreground">
                <Link to="/create-group" className="text-primary hover:underline">
                  Criar novo
                </Link>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Impulsionados</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {userGroups.filter((g) => g.is_boosted).length}
              </div>
              <p className="text-xs text-muted-foreground">Grupos ativos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Perfil</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium">
                <Link to="/profile" className="text-primary hover:underline">
                  Configurações
                </Link>
              </div>
              <p className="text-xs text-muted-foreground">Gerenciar conta</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link to="/create-group">
            <Card className="card-hover cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="gradient-primary rounded-lg p-2">
                    <Plus className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Criar Grupo</CardTitle>
                    <CardDescription>Cadastre um novo grupo</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/boost-group">
            <Card className="card-hover cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="gradient-accent rounded-lg p-2">
                    <TrendingUp className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Impulsionar</CardTitle>
                    <CardDescription>Destaque seus grupos</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/credits">
            <Card className="card-hover cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 rounded-lg p-2">
                    <Coins className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Comprar Créditos</CardTitle>
                    <CardDescription>Adquira mais créditos</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* My Groups */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Meus Grupos</h2>
              <p className="text-muted-foreground">Gerencie e acompanhe seus grupos</p>
            </div>
            <Button asChild>
              <Link to="/create-group">
                <Plus className="mr-2 h-4 w-4" />
                Novo Grupo
              </Link>
            </Button>
          </div>

          {userGroups.length > 0 ? (
            <div className="space-y-6">
              {userGroups.map((group) => (
                <Card key={group.id}>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Group Card */}
                      <div className="lg:col-span-2">
                        <GroupCard group={group as any} />
                      </div>

                      {/* Analytics & Settings */}
                      <div className="space-y-4">
                        {/* Analytics */}
                        <Card className="bg-muted/50">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium">Analytics</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-sm">
                                <Eye className="h-4 w-4 text-muted-foreground" />
                                <span>Visualizações</span>
                              </div>
                              <Badge variant="secondary">{group.views || 0}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-sm">
                                <MousePointer className="h-4 w-4 text-muted-foreground" />
                                <span>Cliques</span>
                              </div>
                              <Badge variant="secondary">{group.clicks || 0}</Badge>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Auto-renew Setting */}
                        {group.is_boosted && (
                          <Card className="bg-muted/50">
                            <CardHeader className="pb-3">
                              <CardTitle className="text-sm font-medium">Configurações</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                  <Label htmlFor={`auto-renew-${group.id}`} className="text-sm">
                                    Renovação automática
                                  </Label>
                                  <p className="text-xs text-muted-foreground">
                                    Renova automaticamente ao expirar
                                  </p>
                                </div>
                                <Switch
                                  id={`auto-renew-${group.id}`}
                                  checked={group.auto_renew || false}
                                  onCheckedChange={() => handleAutoRenewToggle(group.id, group.auto_renew || false)}
                                />
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Nenhum grupo ainda</h3>
                <p className="text-muted-foreground mb-4">
                  Comece criando seu primeiro grupo!
                </p>
                <Button asChild>
                  <Link to="/create-group">
                    <Plus className="mr-2 h-4 w-4" />
                    Criar Primeiro Grupo
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Só Grupos TOP. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
