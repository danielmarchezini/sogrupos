import { createContext, useContext, useState, ReactNode } from 'react';
import { mockGroups as initialGroups } from '@/lib/mockData';
import { toast } from 'sonner';

interface Group {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  description: string;
  category_id: string;
  category: any;
  group_type: 'whatsapp' | 'telegram' | 'discord' | 'other';
  invite_link: string;
  image_url?: string;
  is_boosted: boolean;
  boost_expires_at?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  rules?: string;
  predefined_rules?: string[];
  auto_renew?: boolean;
  views?: number;
  clicks?: number;
}

interface GroupsContextType {
  groups: Group[];
  addGroup: (group: Omit<Group, 'id' | 'created_at' | 'status'>) => void;
  updateGroup: (id: string, updates: Partial<Group>) => void;
  deleteGroup: (id: string) => void;
  approveGroup: (id: string) => void;
  rejectGroup: (id: string) => void;
  getGroupsByUser: (userId: string) => Group[];
  getPendingGroups: () => Group[];
  incrementViews: (id: string) => void;
  incrementClicks: (id: string) => void;
}

const GroupsContext = createContext<GroupsContextType | undefined>(undefined);

export const GroupsProvider = ({ children }: { children: ReactNode }) => {
  const [groups, setGroups] = useState<Group[]>(initialGroups.map(g => ({
    ...g,
    status: (g as any).status || 'approved'
  })) as Group[]);

  const addGroup = (group: Omit<Group, 'id' | 'created_at' | 'status'>) => {
    const newGroup: Group = {
      ...group,
      id: String(groups.length + 1),
      status: 'pending',
      created_at: new Date().toISOString(),
    };
    setGroups([...groups, newGroup]);
    toast.success('Grupo criado! Aguardando aprovação do administrador.');
  };

  const updateGroup = (id: string, updates: Partial<Group>) => {
    setGroups(groups.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const deleteGroup = (id: string) => {
    setGroups(groups.filter(g => g.id !== id));
    toast.success('Grupo excluído com sucesso!');
  };

  const approveGroup = (id: string) => {
    updateGroup(id, { status: 'approved' });
    toast.success('Grupo aprovado com sucesso!');
  };

  const rejectGroup = (id: string) => {
    updateGroup(id, { status: 'rejected' });
    toast.success('Grupo rejeitado!');
  };

  const getGroupsByUser = (userId: string) => {
    return groups.filter(g => g.user_id === userId);
  };

  const getPendingGroups = () => {
    return groups.filter(g => g.status === 'pending');
  };

  const incrementViews = (id: string) => {
    setGroups(groups.map(g => 
      g.id === id ? { ...g, views: (g.views || 0) + 1 } : g
    ));
  };

  const incrementClicks = (id: string) => {
    setGroups(groups.map(g => 
      g.id === id ? { ...g, clicks: (g.clicks || 0) + 1 } : g
    ));
  };

  return (
    <GroupsContext.Provider
      value={{
        groups,
        addGroup,
        updateGroup,
        deleteGroup,
        approveGroup,
        rejectGroup,
        getGroupsByUser,
        getPendingGroups,
        incrementViews,
        incrementClicks,
      }}
    >
      {children}
    </GroupsContext.Provider>
  );
};

export const useGroups = () => {
  const context = useContext(GroupsContext);
  if (context === undefined) {
    throw new Error('useGroups must be used within a GroupsProvider');
  }
  return context;
};
