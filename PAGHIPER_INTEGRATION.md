# Integração PagHiper PIX - Documentação

## 📋 Visão Geral

Este projeto está preparado para integração completa com a API PagHiper para pagamentos via PIX. A integração permite criar cobranças, consultar status, cancelar pagamentos e receber notificações automáticas.

## 🔑 Configuração de Credenciais

### 1. Obter Credenciais no PagHiper

1. Acesse: https://www.paghiper.com/painel/credenciais/
2. Anote suas credenciais:
   - `apiKey` (começa com `apk_`)
   - `token`

### 2. Adicionar Secrets no Lovable Cloud

Você precisa adicionar as seguintes variáveis de ambiente:

```
PAGHIPER_API_KEY=apk_sua_chave_aqui
PAGHIPER_TOKEN=seu_token_aqui
```

**Como adicionar:**
1. No chat do Lovable, peça: "Por favor, adicione os secrets PAGHIPER_API_KEY e PAGHIPER_TOKEN"
2. O assistente abrirá um modal para você inserir os valores
3. Nunca compartilhe essas credenciais publicamente

## 🏗️ Arquitetura

### Edge Functions

A integração utiliza 4 edge functions do Supabase:

#### 1. `create-pix` - Criar Cobrança PIX
- **Endpoint**: `/functions/v1/create-pix`
- **Método**: POST
- **Autenticação**: Supabase Auth (opcional)

**Payload**:
```typescript
{
  order_id: string;           // ID único do pedido
  payer_email: string;        // Email do pagador
  payer_name: string;         // Nome completo
  payer_cpf_cnpj: string;     // CPF ou CNPJ (somente números)
  payer_phone?: string;       // Telefone (opcional)
  notification_url?: string;  // URL para notificações
  items: [{
    description: string;      // Descrição do item
    quantity: number;         // Quantidade
    item_id: string;          // ID do item
    price_cents: number;      // Preço em centavos
  }]
}
```

**Resposta**:
```typescript
{
  success: true,
  transaction_id: string;     // ID da transação no PagHiper
  order_id: string;           // ID do pedido
  pix_code: string;           // Código PIX copia e cola
  qrcode_url: string;         // URL da imagem do QR Code
  bacen_url: string;          // URL do PIX no Bacen
  value_cents: number;        // Valor em centavos
  due_date: string;           // Data de vencimento
  created_date: string;       // Data de criação
  status: string;             // Status do pagamento
}
```

#### 2. `check-pix-status` - Consultar Status
- **Endpoint**: `/functions/v1/check-pix-status`
- **Método**: POST

**Payload**:
```typescript
{
  transaction_id: string;     // ID da transação
}
```

**Resposta**:
```typescript
{
  success: true,
  transaction: {
    transaction_id: string;
    order_id: string;
    status: string;           // pending, paid, canceled, expired
    value_cents: number;
    payer_email: string;
    payer_name: string;
    // ... outros campos
  }
}
```

#### 3. `cancel-pix` - Cancelar Pagamento
- **Endpoint**: `/functions/v1/cancel-pix`
- **Método**: POST

**Payload**:
```typescript
{
  transaction_id: string;
}
```

#### 4. `pix-webhook` - Receber Notificações
- **Endpoint**: `/functions/v1/pix-webhook`
- **Método**: POST
- **Autenticação**: Validação via apiKey e token

Este endpoint deve ser configurado no PagHiper como URL de notificação automática.

**URL para configurar no PagHiper**:
```
https://[seu-projeto].supabase.co/functions/v1/pix-webhook
```

## 📦 Biblioteca Cliente (`src/lib/paghiper.ts`)

### Funções Disponíveis

#### `createPixPayment(data: CreatePixPaymentData): Promise<PixPaymentResponse>`

Cria uma nova cobrança PIX.

```typescript
import { createPixPayment } from '@/lib/paghiper';

const payment = await createPixPayment({
  order_id: `ORDER-${Date.now()}`,
  payer_email: 'cliente@example.com',
  payer_name: 'João Silva',
  payer_cpf_cnpj: '12345678900',
  items: [{
    description: 'Pacote de Créditos - Premium',
    quantity: 1,
    item_id: 'credits-premium',
    price_cents: 10000 // R$ 100,00
  }]
});

console.log('QR Code:', payment.qrcode_url);
console.log('PIX Copia e Cola:', payment.pix_code);
```

#### `checkPixStatus(transaction_id: string): Promise<PixStatusResponse>`

Consulta o status de um pagamento.

```typescript
import { checkPixStatus } from '@/lib/paghiper';

const status = await checkPixStatus('ABC123');
console.log('Status:', status.transaction.status);
```

#### `cancelPixPayment(transaction_id: string): Promise<boolean>`

Cancela um pagamento pendente.

```typescript
import { cancelPixPayment } from '@/lib/paghiper';

const canceled = await cancelPixPayment('ABC123');
```

#### `formatCPFCNPJ(value: string): string`

Formata CPF ou CNPJ com máscara.

```typescript
import { formatCPFCNPJ } from '@/lib/paghiper';

formatCPFCNPJ('12345678900');      // "123.456.789-00"
formatCPFCNPJ('12345678000190');   // "12.345.678/0001-90"
```

#### `validateCPFCNPJ(value: string): boolean`

Valida CPF ou CNPJ (com ou sem formatação).

```typescript
import { validateCPFCNPJ } from '@/lib/paghiper';

validateCPFCNPJ('123.456.789-00');  // true ou false
validateCPFCNPJ('12345678900');     // true ou false
```

## 🗄️ Estrutura de Dados (Banco de Dados)

### Tabela Recomendada: `pix_transactions`

```sql
CREATE TABLE pix_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  transaction_id TEXT UNIQUE NOT NULL,
  order_id TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'canceled', 'expired', 'completed')),
  value_cents INTEGER NOT NULL,
  pix_code TEXT NOT NULL,
  qrcode_url TEXT NOT NULL,
  plan_id TEXT,
  credits_amount INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  paid_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ NOT NULL
);

-- Índices para performance
CREATE INDEX idx_pix_transactions_user_id ON pix_transactions(user_id);
CREATE INDEX idx_pix_transactions_transaction_id ON pix_transactions(transaction_id);
CREATE INDEX idx_pix_transactions_status ON pix_transactions(status);
```

## 🔔 Fluxo de Pagamento

### 1. Usuário Solicita Compra
```
Usuário → Frontend → create-pix Edge Function → PagHiper API
```

### 2. Exibir QR Code e Código PIX
```
Frontend exibe:
- QR Code (qrcode_url)
- Código PIX copia e cola (pix_code)
- Timer de expiração
```

### 3. Usuário Paga via PIX
```
Usuário paga no app do banco → PagHiper detecta pagamento
```

### 4. Notificação Automática
```
PagHiper → pix-webhook Edge Function → Atualiza banco de dados → Credita usuário
```

### 5. Polling (Alternativa)
```
Frontend polling → check-pix-status → Verifica status periodicamente
```

## 📊 Status de Pagamento

| Status | Descrição |
|--------|-----------|
| `pending` | Aguardando pagamento |
| `paid` | Pago (confirmar com consulta) |
| `completed` | Pagamento confirmado e processado |
| `canceled` | Cancelado |
| `expired` | Expirado (sem pagamento) |

## 🔐 Segurança

### ✅ Boas Práticas Implementadas

1. **Credenciais Protegidas**: API Key e Token nunca no frontend
2. **CORS Configurado**: Aceita requisições apenas de origens permitidas
3. **Validação de Webhook**: Verifica autenticidade das notificações
4. **Logs Detalhados**: Facilita debugging e auditoria
5. **Validação de CPF/CNPJ**: Evita erros de digitação

### ⚠️ Importante

- Nunca exponha `PAGHIPER_API_KEY` ou `PAGHIPER_TOKEN` no frontend
- Sempre valide dados no backend antes de enviar ao PagHiper
- Configure RLS (Row Level Security) nas tabelas de transações
- Use HTTPS em produção

## 🧪 Testando a Integração

### 1. Ambiente de Teste (Sandbox)

O PagHiper oferece ambiente de testes. Consulte a documentação:
https://dev.paghiper.com/docs/ambiente-de-testes

### 2. Testar Edge Functions Localmente

```bash
# Deploy das functions
supabase functions deploy create-pix
supabase functions deploy check-pix-status
supabase functions deploy cancel-pix
supabase functions deploy pix-webhook
```

### 3. Testar Via Frontend

```typescript
// Exemplo de teste no componente
const handleTestPayment = async () => {
  try {
    const payment = await createPixPayment({
      order_id: `TEST-${Date.now()}`,
      payer_email: 'test@example.com',
      payer_name: 'Test User',
      payer_cpf_cnpj: '12345678900',
      items: [{
        description: 'Test Payment',
        quantity: 1,
        item_id: 'test-1',
        price_cents: 100 // R$ 1,00
      }]
    });
    
    console.log('Payment created:', payment);
  } catch (error) {
    console.error('Payment error:', error);
  }
};
```

## 📝 Próximos Passos

### Para Ativar a Integração:

1. ✅ **Edge Functions Criadas** (já está pronto)
2. ✅ **Biblioteca Cliente Criada** (já está pronto)
3. ✅ **Tipos TypeScript Definidos** (já está pronto)
4. 🔲 **Adicionar Secrets** (você precisa fazer)
5. 🔲 **Criar Tabela no Banco** (opcional, mas recomendado)
6. 🔲 **Atualizar Página de Créditos** (usar integração real)
7. 🔲 **Configurar Webhook no PagHiper** (após deploy)
8. 🔲 **Testar em Produção**

## 📚 Links Úteis

- [Documentação PagHiper PIX](https://dev.paghiper.com/reference/emissao-de-pix-paghiper)
- [Painel de Credenciais](https://www.paghiper.com/painel/credenciais/)
- [Verificação de Conta](https://www.paghiper.com/painel/detalhes-da-conta/)
- [Suporte PagHiper](https://www.paghiper.com/atendimento/)

## 🆘 Troubleshooting

### Erro: "Missing PagHiper credentials"
- Verifique se os secrets foram adicionados corretamente
- Confirme os nomes: `PAGHIPER_API_KEY` e `PAGHIPER_TOKEN`

### Erro: "Conta não verificada"
- Acesse https://www.paghiper.com/painel/detalhes-da-conta/
- Complete o processo de verificação de conta

### Webhook não está funcionando
- Verifique se a URL está configurada no PagHiper
- Confirme que a edge function `pix-webhook` está deployada
- Verifique os logs: `supabase functions logs pix-webhook`

### QR Code não aparece
- Verifique se `qrcode_url` está na resposta
- Teste a URL diretamente no navegador
- Confirme que o pagamento foi criado com sucesso

## 📞 Suporte

Para dúvidas sobre:
- **PagHiper API**: https://www.paghiper.com/atendimento/
- **Lovable Cloud**: Via chat do Lovable
- **Código/Integração**: Consulte este documento
