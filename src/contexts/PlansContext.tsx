import { createContext, useContext, useState, ReactNode } from 'react';
import { mockBoostPlans as initialPlans } from '@/lib/mockData';
import { toast } from 'sonner';

interface BoostPlan {
  id: string;
  name: string;
  duration_hours: number;
  price: number;
  credits_cost: number;
  is_active: boolean;
}

interface PlansContextType {
  plans: BoostPlan[];
  addPlan: (plan: Omit<BoostPlan, 'id'>) => void;
  updatePlan: (id: string, updates: Partial<BoostPlan>) => void;
  deletePlan: (id: string) => void;
  getActivePlans: () => BoostPlan[];
}

const PlansContext = createContext<PlansContextType | undefined>(undefined);

export const PlansProvider = ({ children }: { children: ReactNode }) => {
  const [plans, setPlans] = useState<BoostPlan[]>(initialPlans);

  const addPlan = (plan: Omit<BoostPlan, 'id'>) => {
    const newPlan: BoostPlan = {
      ...plan,
      id: String(plans.length + 1),
    };
    setPlans([...plans, newPlan]);
    toast.success('Plano criado com sucesso!');
  };

  const updatePlan = (id: string, updates: Partial<BoostPlan>) => {
    setPlans(plans.map(p => p.id === id ? { ...p, ...updates } : p));
    toast.success('Plano atualizado com sucesso!');
  };

  const deletePlan = (id: string) => {
    setPlans(plans.filter(p => p.id !== id));
    toast.success('Plano excluído com sucesso!');
  };

  const getActivePlans = () => {
    return plans.filter(p => p.is_active);
  };

  return (
    <PlansContext.Provider
      value={{
        plans,
        addPlan,
        updatePlan,
        deletePlan,
        getActivePlans,
      }}
    >
      {children}
    </PlansContext.Provider>
  );
};

export const usePlans = () => {
  const context = useContext(PlansContext);
  if (context === undefined) {
    throw new Error('usePlans must be used within a PlansProvider');
  }
  return context;
};
