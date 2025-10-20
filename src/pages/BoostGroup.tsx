import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { mockUser, mockGroups } from "@/lib/mockData";
import { ArrowLeft, Zap, CreditCard, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { SeoHead } from "@/components/SeoHead";
import { SITE_URL } from "@/lib/seo";
import { trackEvent } from "@/hooks/useGoogleAnalytics";
import { trackPixelEvent } from "@/hooks/useFacebookPixel";

const BoostGroup = () => {
  const navigate = useNavigate();
  const userGroups = mockGroups.filter(g => g.user_id === mockUser.id && g.status === "approved");
  const [selectedGroupId, setSelectedGroupId] = useState<string>("");
  const [creditsToUse, setCreditsToUse] = useState<number>(10);

  const selectedGroup = userGroups.find(g => g.id === selectedGroupId);
  const hoursPerCredit = 2; // 2 horas por crédito
  const totalHours = creditsToUse * hoursPerCredit;
  const totalDays = Math.floor(totalHours / 24);
  const remainingHours = totalHours % 24;

  const handleBoost = () => {
    if (!selectedGroupId) {
      toast({
        title: "Selecione um grupo",
        description: "Por favor, escolha um grupo para impulsionar.",
        variant: "destructive",
      });
      return;
    }

    if (creditsToUse > mockUser.credits) {
      toast({
        title: "Créditos insuficientes",
        description: "Você não tem créditos suficientes. Compre mais créditos para continuar.",
        variant: "destructive",
      });
      return;
    }

    trackEvent("boost_group", { group_name: selectedGroup?.name, credits: creditsToUse });
    trackPixelEvent("Purchase", { value: creditsToUse, currency: "BRL" });
    
    toast({
      title: "Grupo impulsionado!",
      description: `Seu grupo está em destaque por ${totalDays > 0 ? `${totalDays}d ` : ''}${remainingHours}h.`,
    });

    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Impulsionar Grupo"
        description="Impulsione seu grupo e aumente sua visibilidade."
        canonical={`${SITE_URL}/boost-group`}
        noindex={true}
        nofollow={true}
      />
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-accent/10 p-3 rounded-full">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <div>
                <CardTitle className="text-3xl">Impulsionar Grupo</CardTitle>
                <CardDescription>
                  Destaque seu grupo e alcance mais pessoas
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Saldo de Créditos */}
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-8 w-8 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Seus Créditos</p>
                      <p className="text-3xl font-bold">{mockUser.credits}</p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={() => navigate("/credits")}>
                    Comprar Mais
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Seleção de Grupo */}
            <div className="space-y-2">
              <Label htmlFor="group">Selecione o Grupo</Label>
              {userGroups.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    Você não tem grupos aprovados para impulsionar.
                  </p>
                  <Button onClick={() => navigate("/create-group")}>
                    Criar Primeiro Grupo
                  </Button>
                </div>
              ) : (
                <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Escolha um grupo" />
                  </SelectTrigger>
                  <SelectContent>
                    {userGroups.map((group) => (
                      <SelectItem key={group.id} value={group.id}>
                        {group.name} {group.is_boosted ? "⭐" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {selectedGroup && (
              <>
                {/* Preview do Grupo */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={selectedGroup.image_url}
                        alt={selectedGroup.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{selectedGroup.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {selectedGroup.description}
                        </p>
                        {selectedGroup.is_boosted && (
                          <Badge className="mt-2 gradient-accent">Em Destaque</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Slider de Créditos */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Créditos a Usar</Label>
                    <Badge variant="outline" className="text-lg font-bold">
                      {creditsToUse} créditos
                    </Badge>
                  </div>
                  <Slider
                    value={[creditsToUse]}
                    onValueChange={(value) => setCreditsToUse(value[0])}
                    min={1}
                    max={Math.min(100, mockUser.credits)}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1 crédito</span>
                    <span>{Math.min(100, mockUser.credits)} créditos</span>
                  </div>
                </div>

                {/* Cálculo de Duração */}
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Duração do Boost</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Créditos:</span>
                        <span className="font-medium">{creditsToUse}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Horas por crédito:</span>
                        <span className="font-medium">{hoursPerCredit}h</span>
                      </div>
                      <div className="h-px bg-border my-2"></div>
                      <div className="flex justify-between text-lg">
                        <span className="font-semibold">Total:</span>
                        <span className="font-bold text-primary">
                          {totalDays > 0 && `${totalDays}d `}
                          {remainingHours}h
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Benefícios */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Benefícios do Boost</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      <span className="text-sm">Aparece no topo da listagem</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      <span className="text-sm">Badge dourado de destaque</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      <span className="text-sm">Maior visibilidade e alcance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      <span className="text-sm">Mais membros para seu grupo</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Botões */}
                <div className="flex gap-3 pt-4">
                  <Button onClick={handleBoost} className="flex-1 gradient-accent">
                    <Zap className="h-4 w-4 mr-2" />
                    Impulsionar Agora
                  </Button>
                  <Button variant="outline" onClick={() => navigate(-1)}>
                    Cancelar
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BoostGroup;
