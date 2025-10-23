export interface PixTransaction {
  id: string;
  user_id: string;
  transaction_id: string;
  order_id: string;
  status: 'pending' | 'paid' | 'canceled' | 'expired' | 'completed';
  value_cents: number;
  pix_code: string;
  qrcode_url: string;
  created_at: string;
  updated_at: string;
  paid_at?: string;
  expires_at: string;
  plan_id?: string;
  credits_amount?: number;
}

export interface CreditPlan {
  id: string;
  name: string;
  credits: number;
  price_cents: number;
  price_brl: number;
  bonus_credits?: number;
  is_popular?: boolean;
  features?: string[];
}

export const CREDIT_PLANS: CreditPlan[] = [
  {
    id: 'starter',
    name: 'Iniciante',
    credits: 10,
    price_cents: 1000,
    price_brl: 10.00,
    features: ['10 créditos', 'Suporte básico']
  },
  {
    id: 'basic',
    name: 'Básico',
    credits: 50,
    price_cents: 4500,
    price_brl: 45.00,
    bonus_credits: 5,
    features: ['50 créditos', '+5 bônus', 'Suporte prioritário']
  },
  {
    id: 'professional',
    name: 'Profissional',
    credits: 100,
    price_cents: 8000,
    price_brl: 80.00,
    bonus_credits: 15,
    is_popular: true,
    features: ['100 créditos', '+15 bônus', 'Suporte VIP', 'Sem taxa extra']
  },
  {
    id: 'premium',
    name: 'Premium',
    credits: 250,
    price_cents: 18000,
    price_brl: 180.00,
    bonus_credits: 50,
    features: ['250 créditos', '+50 bônus', 'Suporte VIP', 'Descontos exclusivos']
  },
  {
    id: 'enterprise',
    name: 'Empresarial',
    credits: 500,
    price_cents: 32000,
    price_brl: 320.00,
    bonus_credits: 150,
    features: ['500 créditos', '+150 bônus', 'Gerente dedicado', 'API access']
  }
];
