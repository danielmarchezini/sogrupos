import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Save, Globe, CreditCard, Bell, Shield, Mail } from "lucide-react";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    // Configurações Gerais
    siteName: "GruposWhats",
    siteDescription: "A melhor plataforma de grupos do WhatsApp",
    contactEmail: "contato@gruposwhats.com",
    supportEmail: "suporte@gruposwhats.com",
    
    // Configurações de Moderação
    autoApproveGroups: false,
    requireEmailVerification: true,
    minGroupNameLength: 3,
    maxGroupNameLength: 100,
    
    // Configurações de Créditos
    initialCredits: 50,
    creditsPerReferral: 25,
    creditsPerReview: 10,
    
    // Configurações de Boost
    minBoostDuration: 24,
    maxBoostDuration: 720,
    boostPricePerHour: 0.50,
    
    // Configurações de Notificações
    notifyOnNewGroup: true,
    notifyOnGroupApproval: true,
    notifyOnGroupRejection: true,
    notifyOnLowCredits: true,
    lowCreditsThreshold: 10,
    
    // Configurações de Segurança
    maxLoginAttempts: 5,
    sessionTimeout: 24,
    requireStrongPassword: true,
    enableTwoFactor: false,
    
    // Configurações de Pagamento
    pixEnabled: true,
    creditCardEnabled: true,
    minPurchaseAmount: 5.00,
    maxPurchaseAmount: 1000.00,
    
    // Configurações SMTP
    smtpHost: "",
    smtpPort: 587,
    smtpUser: "",
    smtpPassword: "",
    smtpFromEmail: "",
    smtpFromName: "GruposWhats",
    smtpSecure: false,
  });

  const handleChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // Aqui você salvaria as configurações no backend
    toast.success("Configurações salvas com sucesso!");
  };

  return (
    <div className="space-y-6">
      {/* Configurações Gerais */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            <CardTitle>Configurações Gerais</CardTitle>
          </div>
          <CardDescription>
            Configurações básicas do site
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="siteName">Nome do Site</Label>
            <Input
              id="siteName"
              value={settings.siteName}
              onChange={(e) => handleChange('siteName', e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="siteDescription">Descrição do Site</Label>
            <Textarea
              id="siteDescription"
              value={settings.siteDescription}
              onChange={(e) => handleChange('siteDescription', e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email de Contato</Label>
              <Input
                id="contactEmail"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="supportEmail">Email de Suporte</Label>
              <Input
                id="supportEmail"
                type="email"
                value={settings.supportEmail}
                onChange={(e) => handleChange('supportEmail', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Moderação */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle>Moderação de Grupos</CardTitle>
          </div>
          <CardDescription>
            Configure como os grupos são aprovados e moderados
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Aprovação Automática</Label>
              <p className="text-sm text-muted-foreground">
                Grupos são aprovados automaticamente sem revisão
              </p>
            </div>
            <Switch
              checked={settings.autoApproveGroups}
              onCheckedChange={(checked) => handleChange('autoApproveGroups', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Verificação de Email Obrigatória</Label>
              <p className="text-sm text-muted-foreground">
                Usuários devem verificar email antes de criar grupos
              </p>
            </div>
            <Switch
              checked={settings.requireEmailVerification}
              onCheckedChange={(checked) => handleChange('requireEmailVerification', checked)}
            />
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minGroupNameLength">Tamanho Mínimo do Nome</Label>
              <Input
                id="minGroupNameLength"
                type="number"
                min="1"
                value={settings.minGroupNameLength}
                onChange={(e) => handleChange('minGroupNameLength', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxGroupNameLength">Tamanho Máximo do Nome</Label>
              <Input
                id="maxGroupNameLength"
                type="number"
                min="1"
                value={settings.maxGroupNameLength}
                onChange={(e) => handleChange('maxGroupNameLength', parseInt(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Créditos */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <CardTitle>Sistema de Créditos</CardTitle>
          </div>
          <CardDescription>
            Configure valores e recompensas do sistema de créditos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="initialCredits">Créditos Iniciais</Label>
              <Input
                id="initialCredits"
                type="number"
                min="0"
                value={settings.initialCredits}
                onChange={(e) => handleChange('initialCredits', parseInt(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                Créditos dados ao novo usuário
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="creditsPerReferral">Créditos por Indicação</Label>
              <Input
                id="creditsPerReferral"
                type="number"
                min="0"
                value={settings.creditsPerReferral}
                onChange={(e) => handleChange('creditsPerReferral', parseInt(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                Créditos ao indicar um amigo
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="creditsPerReview">Créditos por Avaliação</Label>
              <Input
                id="creditsPerReview"
                type="number"
                min="0"
                value={settings.creditsPerReview}
                onChange={(e) => handleChange('creditsPerReview', parseInt(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                Créditos ao avaliar um grupo
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Boost */}
      <Card>
        <CardHeader>
          <CardTitle>Configurações de Boost</CardTitle>
          <CardDescription>
            Configure limites e preços do sistema de boost
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minBoostDuration">Duração Mínima (horas)</Label>
              <Input
                id="minBoostDuration"
                type="number"
                min="1"
                value={settings.minBoostDuration}
                onChange={(e) => handleChange('minBoostDuration', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxBoostDuration">Duração Máxima (horas)</Label>
              <Input
                id="maxBoostDuration"
                type="number"
                min="1"
                value={settings.maxBoostDuration}
                onChange={(e) => handleChange('maxBoostDuration', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="boostPricePerHour">Preço por Hora (R$)</Label>
              <Input
                id="boostPricePerHour"
                type="number"
                step="0.01"
                min="0"
                value={settings.boostPricePerHour}
                onChange={(e) => handleChange('boostPricePerHour', parseFloat(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Notificações */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Notificações</CardTitle>
          </div>
          <CardDescription>
            Configure quando enviar notificações aos usuários
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Novo Grupo Criado</Label>
              <p className="text-sm text-muted-foreground">
                Notificar admin quando novo grupo for criado
              </p>
            </div>
            <Switch
              checked={settings.notifyOnNewGroup}
              onCheckedChange={(checked) => handleChange('notifyOnNewGroup', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Grupo Aprovado</Label>
              <p className="text-sm text-muted-foreground">
                Notificar usuário quando grupo for aprovado
              </p>
            </div>
            <Switch
              checked={settings.notifyOnGroupApproval}
              onCheckedChange={(checked) => handleChange('notifyOnGroupApproval', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Grupo Rejeitado</Label>
              <p className="text-sm text-muted-foreground">
                Notificar usuário quando grupo for rejeitado
              </p>
            </div>
            <Switch
              checked={settings.notifyOnGroupRejection}
              onCheckedChange={(checked) => handleChange('notifyOnGroupRejection', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Créditos Baixos</Label>
              <p className="text-sm text-muted-foreground">
                Notificar usuário quando créditos estiverem baixos
              </p>
            </div>
            <Switch
              checked={settings.notifyOnLowCredits}
              onCheckedChange={(checked) => handleChange('notifyOnLowCredits', checked)}
            />
          </div>

          {settings.notifyOnLowCredits && (
            <div className="space-y-2">
              <Label htmlFor="lowCreditsThreshold">Limite de Créditos Baixos</Label>
              <Input
                id="lowCreditsThreshold"
                type="number"
                min="0"
                value={settings.lowCreditsThreshold}
                onChange={(e) => handleChange('lowCreditsThreshold', parseInt(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                Notificar quando créditos forem menor que este valor
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Configurações de Segurança */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle>Segurança</CardTitle>
          </div>
          <CardDescription>
            Configure políticas de segurança da plataforma
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maxLoginAttempts">Tentativas Máximas de Login</Label>
              <Input
                id="maxLoginAttempts"
                type="number"
                min="1"
                value={settings.maxLoginAttempts}
                onChange={(e) => handleChange('maxLoginAttempts', parseInt(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                Bloquear conta após este número de tentativas
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sessionTimeout">Timeout de Sessão (horas)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                min="1"
                value={settings.sessionTimeout}
                onChange={(e) => handleChange('sessionTimeout', parseInt(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                Desconectar usuário após este período
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Senha Forte Obrigatória</Label>
              <p className="text-sm text-muted-foreground">
                Exigir senhas com letras, números e caracteres especiais
              </p>
            </div>
            <Switch
              checked={settings.requireStrongPassword}
              onCheckedChange={(checked) => handleChange('requireStrongPassword', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Autenticação de Dois Fatores</Label>
              <p className="text-sm text-muted-foreground">
                Habilitar 2FA para todos os usuários
              </p>
            </div>
            <Switch
              checked={settings.enableTwoFactor}
              onCheckedChange={(checked) => handleChange('enableTwoFactor', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Pagamento */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <CardTitle>Pagamentos</CardTitle>
          </div>
          <CardDescription>
            Configure métodos e limites de pagamento
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>PIX Habilitado</Label>
              <p className="text-sm text-muted-foreground">
                Permitir pagamentos via PIX
              </p>
            </div>
            <Switch
              checked={settings.pixEnabled}
              onCheckedChange={(checked) => handleChange('pixEnabled', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Cartão de Crédito Habilitado</Label>
              <p className="text-sm text-muted-foreground">
                Permitir pagamentos via cartão de crédito
              </p>
            </div>
            <Switch
              checked={settings.creditCardEnabled}
              onCheckedChange={(checked) => handleChange('creditCardEnabled', checked)}
            />
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minPurchaseAmount">Valor Mínimo (R$)</Label>
              <Input
                id="minPurchaseAmount"
                type="number"
                step="0.01"
                min="0"
                value={settings.minPurchaseAmount}
                onChange={(e) => handleChange('minPurchaseAmount', parseFloat(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxPurchaseAmount">Valor Máximo (R$)</Label>
              <Input
                id="maxPurchaseAmount"
                type="number"
                step="0.01"
                min="0"
                value={settings.maxPurchaseAmount}
                onChange={(e) => handleChange('maxPurchaseAmount', parseFloat(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações SMTP */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            <CardTitle>Configuração SMTP</CardTitle>
          </div>
          <CardDescription>
            Configure o servidor SMTP para envio de emails do sistema
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="smtpHost">Host SMTP</Label>
              <Input
                id="smtpHost"
                value={settings.smtpHost}
                onChange={(e) => handleChange('smtpHost', e.target.value)}
                placeholder="smtp.gmail.com"
              />
              <p className="text-xs text-muted-foreground">
                Endereço do servidor SMTP
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="smtpPort">Porta SMTP</Label>
              <Input
                id="smtpPort"
                type="number"
                value={settings.smtpPort}
                onChange={(e) => handleChange('smtpPort', parseInt(e.target.value))}
                placeholder="587"
              />
              <p className="text-xs text-muted-foreground">
                Porta padrão: 587 (TLS) ou 465 (SSL)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="smtpUser">Usuário SMTP</Label>
              <Input
                id="smtpUser"
                value={settings.smtpUser}
                onChange={(e) => handleChange('smtpUser', e.target.value)}
                placeholder="seu-email@gmail.com"
              />
              <p className="text-xs text-muted-foreground">
                Email ou usuário para autenticação
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="smtpPassword">Senha SMTP</Label>
              <Input
                id="smtpPassword"
                type="password"
                value={settings.smtpPassword}
                onChange={(e) => handleChange('smtpPassword', e.target.value)}
                placeholder="••••••••"
              />
              <p className="text-xs text-muted-foreground">
                Senha ou token de aplicativo
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="smtpFromEmail">Email do Remetente</Label>
              <Input
                id="smtpFromEmail"
                type="email"
                value={settings.smtpFromEmail}
                onChange={(e) => handleChange('smtpFromEmail', e.target.value)}
                placeholder="noreply@gruposwhats.com"
              />
              <p className="text-xs text-muted-foreground">
                Email que aparecerá como remetente
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="smtpFromName">Nome do Remetente</Label>
              <Input
                id="smtpFromName"
                value={settings.smtpFromName}
                onChange={(e) => handleChange('smtpFromName', e.target.value)}
                placeholder="GruposWhats"
              />
              <p className="text-xs text-muted-foreground">
                Nome que aparecerá como remetente
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Conexão Segura (TLS/SSL)</Label>
              <p className="text-sm text-muted-foreground">
                Usar criptografia TLS/SSL para conexão segura
              </p>
            </div>
            <Switch
              checked={settings.smtpSecure}
              onCheckedChange={(checked) => handleChange('smtpSecure', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Botão Salvar */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          <Save className="h-4 w-4 mr-2" />
          Salvar Todas as Configurações
        </Button>
      </div>
    </div>
  );
};

export default AdminSettings;
