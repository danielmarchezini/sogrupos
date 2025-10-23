import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CancelPixRequest {
  transaction_id: string;
  status: 'canceled';
}

interface CancelResponse {
  result: string;
  response_message: string;
  cancellation_request?: {
    transaction_id: string;
    status: string;
    cancellation_date: string;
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

    const { transaction_id }: CancelPixRequest = await req.json();
    console.log('Canceling PIX payment:', { transaction_id });

    const response = await fetch('https://pix.paghiper.com/invoice/cancel/', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        apiKey,
        token,
        transaction_id,
        status: 'canceled'
      })
    });

    const cancelData: CancelResponse = await response.json();
    console.log('PagHiper cancel response:', {
      result: cancelData.result,
      status: cancelData.cancellation_request?.status
    });

    if (cancelData.result === 'reject') {
      return new Response(
        JSON.stringify({
          error: cancelData.response_message || 'Erro ao cancelar pagamento',
          details: cancelData
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        cancellation: cancelData.cancellation_request
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in cancel-pix function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Erro interno ao cancelar pagamento' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);
