// Using Supabase client for edge functions
declare const Deno: any;

const getSupabaseClient = () => {
  // This will be available in the browser environment
  if (typeof window !== 'undefined' && (window as any).supabase) {
    return (window as any).supabase;
  }
  
  // Fallback for edge functions
  const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || Deno?.env?.get('SUPABASE_URL');
  const supabaseKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || Deno?.env?.get('SUPABASE_ANON_KEY');
  
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase configuration not found');
  }
  
  // This assumes supabase is globally available
  return { functions: { invoke: async (name: string, options: any) => {
    const response = await fetch(`${supabaseUrl}/functions/v1/${name}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseKey}`,
        ...options.headers
      },
      body: JSON.stringify(options.body)
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { data: null, error: { message: data.error || 'Request failed' } };
    }
    
    return { data, error: null };
  }}};
};

export interface PixPaymentItem {
  description: string;
  quantity: number;
  item_id: string;
  price_cents: number;
}

export interface CreatePixPaymentData {
  order_id: string;
  payer_email: string;
  payer_name: string;
  payer_cpf_cnpj: string;
  payer_phone?: string;
  items: PixPaymentItem[];
  notification_url?: string;
}

export interface PixPaymentResponse {
  success: boolean;
  transaction_id: string;
  order_id: string;
  pix_code: string;
  qrcode_url: string;
  bacen_url?: string;
  value_cents: number;
  due_date: string;
  created_date: string;
  status: string;
}

export interface PixStatusResponse {
  success: boolean;
  transaction: {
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

export const createPixPayment = async (
  data: CreatePixPaymentData
): Promise<PixPaymentResponse> => {
  try {
    const supabase = getSupabaseClient();
    const { data: responseData, error } = await supabase.functions.invoke('create-pix', {
      body: data
    });

    if (error) {
      console.error('Error creating PIX payment:', error);
      throw new Error(error.message || 'Erro ao criar pagamento PIX');
    }

    if (responseData.error) {
      throw new Error(responseData.error);
    }

    return responseData;
  } catch (error: any) {
    console.error('Error in createPixPayment:', error);
    throw error;
  }
};

export const checkPixStatus = async (
  transaction_id: string
): Promise<PixStatusResponse> => {
  try {
    const supabase = getSupabaseClient();
    const { data: responseData, error } = await supabase.functions.invoke('check-pix-status', {
      body: { transaction_id }
    });

    if (error) {
      console.error('Error checking PIX status:', error);
      throw new Error(error.message || 'Erro ao consultar status do pagamento');
    }

    if (responseData.error) {
      throw new Error(responseData.error);
    }

    return responseData;
  } catch (error: any) {
    console.error('Error in checkPixStatus:', error);
    throw error;
  }
};

export const cancelPixPayment = async (transaction_id: string): Promise<boolean> => {
  try {
    const supabase = getSupabaseClient();
    const { data: responseData, error } = await supabase.functions.invoke('cancel-pix', {
      body: { transaction_id }
    });

    if (error) {
      console.error('Error canceling PIX payment:', error);
      throw new Error(error.message || 'Erro ao cancelar pagamento');
    }

    if (responseData.error) {
      throw new Error(responseData.error);
    }

    return responseData.success;
  } catch (error: any) {
    console.error('Error in cancelPixPayment:', error);
    throw error;
  }
};

export const formatCPFCNPJ = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  
  if (cleaned.length <= 11) {
    // CPF: 000.000.000-00
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  } else {
    // CNPJ: 00.000.000/0000-00
    return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  }
};

export const validateCPFCNPJ = (value: string): boolean => {
  const cleaned = value.replace(/\D/g, '');
  
  if (cleaned.length === 11) {
    return validateCPF(cleaned);
  } else if (cleaned.length === 14) {
    return validateCNPJ(cleaned);
  }
  
  return false;
};

const validateCPF = (cpf: string): boolean => {
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cpf.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i)) * (11 - i);
  }
  digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cpf.charAt(10))) return false;
  
  return true;
};

const validateCNPJ = (cnpj: string): boolean => {
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  
  let size = cnpj.length - 2;
  let numbers = cnpj.substring(0, size);
  const digits = cnpj.substring(size);
  let sum = 0;
  let pos = size - 7;
  
  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  
  let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(digits.charAt(0))) return false;
  
  size = size + 1;
  numbers = cnpj.substring(0, size);
  sum = 0;
  pos = size - 7;
  
  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  
  result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(digits.charAt(1))) return false;
  
  return true;
};
