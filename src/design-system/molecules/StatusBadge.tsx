import Badge from '../atoms/Badge';

import './StatusBadge.scss';

type VacaStatus =
  | 'BORRADOR'
  | 'ABIERTA'
  | 'CERRADA'
  | 'COMPLETADA'
  | 'CANCELADA';

interface StatusBadgeProps {
  status: VacaStatus;
}

const statusVariants: Record<
  VacaStatus,
  'success' | 'warning' | 'error' | 'info'
> = {
  BORRADOR: 'info',
  ABIERTA: 'success',
  CERRADA: 'warning',
  COMPLETADA: 'success',
  CANCELADA: 'error',
};

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="status-badge">
      <Badge variant={statusVariants[status]}>
        {status}
      </Badge>
    </span>
  );
}

export default StatusBadge;
