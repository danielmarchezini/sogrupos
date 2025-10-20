import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, Crown } from "lucide-react";
import { mockBoostPlans } from "@/lib/mockData";
import { SeoHead } from "@/components/SeoHead";
import { SITE_URL } from "@/lib/seo";

const Plans = () => {
  const getPlanIcon = (index: number) => {
    switch (index) {
      case 0:
        return Star;
      case 1:
        return Zap;
      case 2:
        return Crown;
      default:
        return Star;
    }
  };

  const getPlanColor = (index: number) => {
    switch (index) {
      case 0:
        return "bg-orange-500";
      case 1:
        return "bg-slate-400";
      case 2:
        return "bg-yellow-500";
      default:
        return "bg-primary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Planos de Impulsionamento"
        description="Impulsione seu grupo e alcance mais pessoas. Escolha o plano ideal para destacar seu grupo no topo da lista e crescer sua comunidade rapidamente."
        keywords="planos boost, impulsionar grupo, destacar grupo, planos whatsapp, crescer grupo"
        canonical={`${SITE_URL}/plans`}
      />
      
      <Header />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Planos de Impulsionamento
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Destaque seu grupo e alcance mais pessoas com nossos planos de boost
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {mockBoostPlans.map((plan, index) => {
            const Icon = getPlanIcon(index);
            const isPremium = index === 2;

            return (
              <Card
                key={plan.id}
                className={`relative ${isPremium ? 'border-accent ring-2 ring-accent/20' : ''}`}
              >
                {isPremium && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="gradient-accent px-4 py-1">Mais Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <div className={`w-12 h-12 ${getPlanColor(index)} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>
                    {plan.duration_hours}h de destaque
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center pb-8">
                  <div className="mb-6">
                    <span className="text-4xl font-bold">
                      R$ {plan.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">
                        {plan.credits_cost} créditos
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">
                        Aparece no topo da listagem
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">
                        Badge de destaque
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">
                        Maior visibilidade
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className={`w-full ${isPremium ? 'gradient-accent' : ''}`}
                    variant={isPremium ? 'default' : 'outline'}
                    asChild
                  >
                    <Link to="/credits">Comprar Agora</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                Por que impulsionar seu grupo?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">✨ Mais Visibilidade</h3>
                  <p className="text-muted-foreground">
                    Seu grupo aparece no topo da listagem, sendo visto primeiro por todos os visitantes.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">🚀 Crescimento Rápido</h3>
                  <p className="text-muted-foreground">
                    Aumente significativamente o número de membros do seu grupo em pouco tempo.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">⭐ Badge Especial</h3>
                  <p className="text-muted-foreground">
                    Receba um badge dourado de "Destaque" que chama ainda mais atenção.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">📊 Relatórios</h3>
                  <p className="text-muted-foreground">
                    Acompanhe o desempenho do seu grupo com estatísticas detalhadas.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Já tem créditos? Impulsione agora mesmo!
          </p>
          <Button size="lg" asChild>
            <Link to="/boost-group">Impulsionar Grupo</Link>
          </Button>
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

export default Plans;
