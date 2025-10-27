import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface EmailRequest {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  smtpConfig?: {
    host: string;
    port: number;
    username: string;
    password: string;
    fromEmail: string;
    fromName: string;
    secure: boolean;
  };
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, subject, html, text, smtpConfig }: EmailRequest = await req.json();

    // Use provided config or fall back to environment variables
    const config = smtpConfig || {
      host: Deno.env.get('SMTP_HOST') || '',
      port: parseInt(Deno.env.get('SMTP_PORT') || '587'),
      username: Deno.env.get('SMTP_USER') || '',
      password: Deno.env.get('SMTP_PASSWORD') || '',
      fromEmail: Deno.env.get('SMTP_FROM_EMAIL') || '',
      fromName: Deno.env.get('SMTP_FROM_NAME') || 'Grupos WhatsApp',
      secure: Deno.env.get('SMTP_SECURE') === 'true',
    };

    // Validate configuration
    if (!config.host || !config.username || !config.password || !config.fromEmail) {
      console.error('Missing SMTP configuration');
      return new Response(
        JSON.stringify({ 
          error: 'SMTP não configurado. Configure as credenciais SMTP no painel admin.' 
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        }
      );
    }

    // Initialize SMTP client
    const client = new SMTPClient({
      connection: {
        hostname: config.host,
        port: config.port,
        tls: config.secure,
        auth: {
          username: config.username,
          password: config.password,
        },
      },
    });

    // Prepare recipients
    const recipients = Array.isArray(to) ? to : [to];

    // Send email
    await client.send({
      from: `${config.fromName} <${config.fromEmail}>`,
      to: recipients,
      subject: subject,
      content: text || '',
      html: html || text || '',
    });

    await client.close();

    console.log('Email sent successfully to:', recipients);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Email enviado com sucesso',
        recipients: recipients 
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error('Error sending email:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Erro ao enviar email',
        details: error.message 
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    );
  }
};

serve(handler);
