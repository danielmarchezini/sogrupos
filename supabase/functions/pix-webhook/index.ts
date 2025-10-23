import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface WebhookNotification {
  apiKey: string;
  token: string;
  transaction_id: string;
  notification_id: string;
}

interface StatusResponse {
  result: string;
  response_message: string;
  status_request: {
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
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('PAGHIPER_API_KEY');
    const token = Deno.env.get('PAGHIPER_TOKEN');
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    if (!apiKey || !token) {
      console.error('Missing PagHiper credentials');
      return new Response('Unauthorized', { status: 401 });
    }

    const notification: WebhookNotification = await req.json();
    console.log('Received webhook notification:', {
      transaction_id: notification.transaction_id,
      notification_id: notification.notification_id
    });

    // Verify notification authenticity
    if (notification.apiKey !== apiKey || notification.token !== token) {
      console.error('Invalid webhook credentials');
      return new Response('Unauthorized', { status: 401 });
    }

    // Query transaction status
    const statusResponse = await fetch('https://pix.paghiper.com/invoice/status/', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        apiKey,
        token,
        transaction_id: notification.transaction_id
      })
    });

    const statusData: StatusResponse = await statusResponse.json();
    console.log('Transaction status:', {
      transaction_id: notification.transaction_id,
      status: statusData.status_request?.status
    });

    if (statusData.result === 'success' && statusData.status_request) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      // Update transaction in database (you'll need to create this table)
      // This is a placeholder - adjust according to your database schema
      const { error: updateError } = await supabase
        .from('pix_transactions')
        .update({
          status: statusData.status_request.status,
          status_date: statusData.status_request.status_date,
          updated_at: new Date().toISOString()
        })
        .eq('transaction_id', notification.transaction_id);

      if (updateError) {
        console.error('Error updating transaction:', updateError);
      } else {
        console.log('Transaction updated successfully');
        
        // If payment is completed, credit user account
        if (statusData.status_request.status === 'paid' || 
            statusData.status_request.status === 'completed') {
          // Add logic to credit user's account based on order_id
          console.log('Payment confirmed, crediting user account');
        }
      }
    }

    return new Response(
      JSON.stringify({ received: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in pix-webhook function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);
