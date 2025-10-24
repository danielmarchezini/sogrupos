import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

interface Group {
  id: string;
  name: string;
  is_boosted: boolean;
  boost_expires_at?: string;
  user_id: string;
}

export const useBoostExpirationNotifier = (groups: Group[], currentUserId: string | undefined) => {
  const notifiedGroups = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!currentUserId) return;

    const checkExpirations = () => {
      const now = new Date();
      const userGroups = groups.filter(g => g.user_id === currentUserId && g.is_boosted);

      userGroups.forEach(group => {
        if (!group.boost_expires_at) return;

        const expiresAt = new Date(group.boost_expires_at);
        const hoursRemaining = Math.floor((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60));

        // Notify when 24 hours remaining (only once)
        if (hoursRemaining <= 24 && hoursRemaining > 0 && !notifiedGroups.current.has(group.id)) {
          notifiedGroups.current.add(group.id);
          toast.warning(`O boost do grupo "${group.name}" expira em ${hoursRemaining}h!`, {
            description: 'Considere renovar para continuar em destaque.',
            duration: 10000,
          });
        }

        // Notify when expired
        if (hoursRemaining <= 0 && notifiedGroups.current.has(group.id)) {
          notifiedGroups.current.delete(group.id);
          toast.info(`O boost do grupo "${group.name}" expirou.`, {
            description: 'Renove para voltar aos destaques.',
          });
        }
      });
    };

    // Check immediately
    checkExpirations();

    // Check every hour
    const interval = setInterval(checkExpirations, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, [groups, currentUserId]);
};
