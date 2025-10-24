import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send, Hash, Star, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGroups } from "@/contexts/GroupsContext";

interface GroupCardProps {
  group: {
    id: string;
    name: string;
    slug: string;
    description: string;
    category: { name: string };
    group_type: 'whatsapp' | 'telegram' | 'discord' | 'other';
    image_url?: string;
    is_boosted: boolean;
    boost_expires_at?: string;
    status?: string;
    views?: number;
    clicks?: number;
    auto_renew?: boolean;
  };
  showBoostBadge?: boolean;
}

const GroupCard = ({ group, showBoostBadge = true }: GroupCardProps) => {
  const { incrementClicks } = useGroups();

  const handleEntrarClick = () => {
    incrementClicks(group.id);
  };

  const getGroupIcon = () => {
    switch (group.group_type) {
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4" />;
      case 'telegram':
        return <Send className="h-4 w-4" />;
      case 'discord':
        return <Hash className="h-4 w-4" />;
      default:
        return <MessageCircle className="h-4 w-4" />;
    }
  };

  const calculateHoursRemaining = () => {
    if (!group.boost_expires_at) return 0;
    const now = new Date();
    const expires = new Date(group.boost_expires_at);
    const diff = expires.getTime() - now.getTime();
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60)));
  };

  const hoursRemaining = group.is_boosted ? calculateHoursRemaining() : 0;
  const isActiveBoosted = group.is_boosted && hoursRemaining > 0;

  return (
    <Card className={cn(
      "overflow-hidden card-hover shadow-[var(--shadow-card)]",
      isActiveBoosted && "border-accent/50 ring-2 ring-accent/20"
    )}>
      <CardHeader className="p-0">
        <div className="relative h-48 w-full overflow-hidden">
          {group.image_url && (
            <img
              src={group.image_url}
              alt={group.name}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          )}
          {isActiveBoosted && showBoostBadge && (
            <div className="absolute top-3 right-3">
              <Badge className="gradient-accent font-semibold shadow-lg">
                <Star className="mr-1 h-3 w-3 fill-current" />
                Destaque
              </Badge>
            </div>
          )}
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur">
              {group.category.name}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-bold line-clamp-1">{group.name}</h3>
          <Badge variant="outline" className="ml-2">
            {getGroupIcon()}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {group.description}
        </p>
        {isActiveBoosted && (
          <div className="flex items-center text-xs text-accent font-medium mb-2">
            <Clock className="mr-1 h-3 w-3" />
            {hoursRemaining}h restantes
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" asChild>
          <Link to={`/grupo-whats/${group.slug}`}>Ver Detalhes</Link>
        </Button>
        <Button size="sm" className="flex-1" onClick={handleEntrarClick}>
          Entrar
        </Button>
      </CardFooter>
    </Card>
  );
};

export default GroupCard;
