import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CheckStatusRequest {
  transaction_id: string;
}

interface StatusResponse {
  result: string;
  response_message: string;
  status_request?: {
    transaction_id: string;
    order_id: string;
    created_date: string;
    status: string;
    status_date: string;
    due_date: string;
    value_cents: number;
    payer_email: string;
    payer_name: string;
    payer_cpf_cnpj: string;
  };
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

    const { transaction_id }: CheckStatusRequest = await req.json();
    console.log('Checking PIX status:', { transaction_id });

    const response = await fetch('https://pix.paghiper.com/invoice/status/', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        apiKey,
        token,
        transaction_id
      })
    });

    const statusData: StatusResponse = await response.json();
    console.log('PagHiper status response:', {
      result: statusData.result,
      status: statusData.status_request?.status
    });

    if (statusData.result === 'reject') {
      return new Response(
        JSON.stringify({
          error: statusData.response_message || 'Erro ao consultar status',
          details: statusData
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        transaction: statusData.status_request
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in check-pix-status function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Erro interno ao consultar status' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);
