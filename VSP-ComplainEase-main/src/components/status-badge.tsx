import type { ComplaintStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Circle, Clock, CheckCircle2 } from 'lucide-react';

type StatusBadgeProps = {
  status: ComplaintStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    Pending: {
      label: 'Pending',
      className: 'bg-warning text-warning-foreground border-warning/50',
      icon: <Clock className="h-3 w-3 mr-1.5" />,
    },
    'In-Progress': {
      label: 'In-Progress',
      className: 'bg-info text-info-foreground border-info/50',
      icon: <Circle className="h-3 w-3 mr-1.5 animate-pulse" />,
    },
    Resolved: {
      label: 'Resolved',
      className: 'bg-success text-success-foreground border-success/50',
      icon: <CheckCircle2 className="h-3 w-3 mr-1.5" />,
    },
  };

  const config = statusConfig[status];

  return (
    <Badge className={cn('flex items-center w-fit', config.className)}>
      {config.icon}
      <span>{config.label}</span>
    </Badge>
  );
}
