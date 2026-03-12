'use client';

import { Badge } from '@/components/ui/badge';

const statusColorMap = {
  active: 'bg-green-500/20 text-green-400',
  inactive: 'bg-red-500/20 text-red-400',
  pending: 'bg-yellow-500/20 text-yellow-400',
  'on-leave': 'bg-yellow-500/20 text-yellow-400',
  completed: 'bg-green-500/20 text-green-400',
  'in-progress': 'bg-blue-500/20 text-blue-400',
  'on-hold': 'bg-orange-500/20 text-orange-400',
  approved: 'bg-green-500/20 text-green-400',
  rejected: 'bg-red-500/20 text-red-400',
  absent: 'bg-red-500/20 text-red-400',
  present: 'bg-green-500/20 text-green-400',
  high: 'bg-red-500/20 text-red-400',
  medium: 'bg-yellow-500/20 text-yellow-400',
  low: 'bg-green-500/20 text-green-400',
};

export default function StatusBadge({ status, className = '' }) {
  const colorClass = statusColorMap[status] || 'bg-gray-500/20 text-gray-400';
  const displayStatus = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <Badge className={`${colorClass} ${className}`}>
      {displayStatus}
    </Badge>
  );
}
