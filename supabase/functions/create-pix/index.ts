import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CreatePixRequest {
  order_id: string;
  payer_email: string;
  payer_name: string;
  payer_cpf_cnpj: string;
  payer_phone?: string;
  payer_street?: string;
  payer_number?: string;
  payer_complement?: string;
  payer_district?: string;
  payer_city?: string;
  payer_state?: string;
  payer_zip_code?: string;
  days_due_date?: number;
  notification_url?: string;
  discount_cents?: number;
  shipping_price_cents?: number;
  shipping_methods?: string;
  fixed_description?: boolean;
  type_bank_slip?: string;
  partners_id?: string;
  items: Array<{
    description: string;
    quantity: number;
    item_id: string;
    price_cents: number;
  }>;
}

interface PagHiperPixResponse {
  result: string;
  response_message: string;
  transaction_id?: string;
  order_id?: string;
  created_date?: string;
  status?: string;
  status_date?: string;
  due_date?: string;
  value_cents?: number;
  emv?: string;
  bacen_url?: string;
  qrcode_image_url?: string;
  pix_code?: string;
  http_code?: number;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('PAGHIPER_API_KEY');
    const token = Deno.env.get('PAGHIPER_TOKEN');

    if (!apiKey || !token) {
      console.error('Missing PagHiper credentials');
      return new Response(
        JSON.stringify({ error: 'Configuração de pagamento incompleta' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const requestData: CreatePixRequest = await req.json();
    console.log('Creating PIX payment:', { order_id: requestData.order_id });

    const pagHiperPayload = {
      apiKey,
      token,
      order_id: requestData.order_id,
      payer_email: requestData.payer_email,
      payer_name: requestData.payer_name,
      payer_cpf_cnpj: requestData.payer_cpf_cnpj,
      payer_phone: requestData.payer_phone || '',
      payer_street: requestData.payer_street || '',
      payer_number: requestData.payer_number || '',
      payer_complement: requestData.payer_complement || '',
      payer_district: requestData.payer_district || '',
      payer_city: requestData.payer_city || '',
      payer_state: requestData.payer_state || '',
      payer_zip_code: requestData.payer_zip_code || '',
      days_due_date: requestData.days_due_date || 1,
      notification_url: requestData.notification_url || '',
      discount_cents: requestData.discount_cents || 0,
      shipping_price_cents: requestData.shipping_price_cents || 0,
      shipping_methods: requestData.shipping_methods || '',
      fixed_description: requestData.fixed_description !== false,
      type_bank_slip: requestData.type_bank_slip || 'pix',
      partners_id: requestData.partners_id || '',
      items: requestData.items
    };

    const response = await fetch('https://pix.paghiper.com/invoice/create/', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pagHiperPayload)
    });

    const responseData: PagHiperPixResponse = await response.json();
    console.log('PagHiper response:', { 
      result: responseData.result, 
      transaction_id: responseData.transaction_id,
      http_code: responseData.http_code 
    });

    if (responseData.result === 'reject') {
      console.error('PagHiper rejected request:', responseData.response_message);
      return new Response(
        JSON.stringify({ 
          error: responseData.response_message || 'Erro ao criar pagamento PIX',
          details: responseData
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        transaction_id: responseData.transaction_id,
        order_id: responseData.order_id,
        pix_code: responseData.pix_code || responseData.emv,
        qrcode_url: responseData.qrcode_image_url,
        bacen_url: responseData.bacen_url,
        value_cents: responseData.value_cents,
        due_date: responseData.due_date,
        created_date: responseData.created_date,
        status: responseData.status
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in create-pix function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Erro interno ao processar pagamento' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);
