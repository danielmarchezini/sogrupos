import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockUser, mockBoostPlans } from "@/lib/mockData";
import { CreditCard, Check, Star, Zap, Crown, Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { SeoHead } from "@/components/SeoHead";
import { SITE_URL } from "@/lib/seo";
import { trackEvent } from "@/hooks/useGoogleAnalytics";
import { trackPixelEvent } from "@/hooks/useFacebookPixel";

const Credits = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [pixCode] = useState("00020126580014br.gov.bcb.pix0136a1b2c3d4-e5f6-7890-abcd-ef1234567890520400005303986540550.005802BR5925Nome do Beneficiario6009SAO PAULO62070503***63041D3D");

  const getPlanIcon = (index: number) => {
    switch (index) {
      case 0: return Star;
      case 1: return Zap;
      case 2: return Crown;
      default: return Star;
    }
  };

  const getPlanColor = (index: number) => {
    switch (index) {
      case 0: return "bg-orange-500";
      case 1: return "bg-slate-400";
      case 2: return "bg-yellow-500";
      default: return "bg-primary";
    }
  };

  const handleBuyPlan = (plan: any) => {
    setSelectedPlan(plan);
    setShowPaymentDialog(true);
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode);
    toast({
      title: "Código copiado!",
      description: "Cole no seu app de pagamento PIX.",
    });
  };

  const handlePurchase = (plan: any) => {
    setSelectedPlan(plan);
    setShowPaymentDialog(true);
    trackEvent("purchase", { plan: plan.name, value: plan.price });
    trackPixelEvent("AddToCart", { value: plan.price, currency: "BRL" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Comprar Créditos"
        description="Compre créditos para impulsionar seus grupos."
        canonical={`${SITE_URL}/credits`}
        noindex={true}
        nofollow={true}
      />
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Saldo de Créditos */}
        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary/20 p-4 rounded-full">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Seus Créditos</p>
                  <p className="text-4xl font-bold">{mockUser.credits}</p>
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="text-sm text-muted-foreground mb-2">Pronto para impulsionar?</p>
                <Button onClick={() => navigate("/boost-group")} className="gradient-primary">
                  Impulsionar Grupo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Comprar Créditos
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Escolha o plano ideal para impulsionar seus grupos
          </p>
        </div>

        {/* Planos */}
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
                    {plan.credits_cost} créditos
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center pb-8">
                  <div className="mb-6">
                    <span className="text-4xl font-bold">
                      R$ {plan.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="space-y-3 text-left mb-6">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">
                        {plan.duration_hours}h de destaque por crédito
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
                        Badge de destaque dourado
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm">
                        Maior visibilidade
                      </span>
                    </div>
                  </div>
                  <Button
                    onClick={() => handlePurchase(plan)}
                    className={`w-full ${isPremium ? 'gradient-accent' : ''}`}
                    variant={isPremium ? 'default' : 'outline'}
                    onClick={() => handleBuyPlan(plan)}
                  >
                    Comprar Agora
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Histórico */}
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Histórico de Transações</CardTitle>
            <CardDescription>Suas últimas compras de créditos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: 1, plan: "Ouro", credits: 100, amount: 149.90, date: "2024-01-15", status: "completed" },
                { id: 2, plan: "Prata", credits: 50, amount: 79.90, date: "2024-01-10", status: "completed" },
                { id: 3, plan: "Bronze", credits: 20, amount: 34.90, date: "2024-01-05", status: "completed" },
              ].map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div>
                    <p className="font-medium">Plano {transaction.plan}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(transaction.date).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-500">+{transaction.credits} créditos</p>
                    <p className="text-sm text-muted-foreground">
                      R$ {transaction.amount.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Dialog de Pagamento PIX */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Pagamento via PIX</DialogTitle>
            <DialogDescription>
              Escaneie o QR Code ou copie o código PIX para pagar
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedPlan && (
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Valor a pagar</p>
                <p className="text-3xl font-bold">R$ {selectedPlan.price.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedPlan.credits_cost} créditos
                </p>
              </div>
            )}
            
            {/* QR Code Placeholder */}
            <div className="bg-muted p-6 rounded-lg flex items-center justify-center">
              <div className="w-48 h-48 bg-background border-4 border-primary rounded-lg flex items-center justify-center">
                <p className="text-xs text-center text-muted-foreground px-4">
                  QR Code PIX<br/>
                  (Demo)
                </p>
              </div>
            </div>

            {/* Código PIX */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Código PIX Copia e Cola</Label>
              <div className="flex gap-2">
                <Input
                  value={pixCode}
                  readOnly
                  className="font-mono text-xs"
                />
                <Button onClick={copyPixCode} size="icon">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                ℹ️ Após o pagamento, os créditos serão adicionados automaticamente à sua conta em até 5 minutos.
              </p>
            </div>

            <Button onClick={() => setShowPaymentDialog(false)} variant="outline" className="w-full">
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Credits;
