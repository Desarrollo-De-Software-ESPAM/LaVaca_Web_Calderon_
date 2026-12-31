import Button from '../atoms/Button';
import Badge from '../atoms/Badge';

import './AporteCard.scss';

type AporteMetodo = 'TRANSFERENCIA' | 'EFECTIVO' | 'TARJETA';

type AporteEstado = 'EN_REVISION' | 'APROBADO' | 'RECHAZADO';

type MetaMoneda = 'USD' | 'EUR' | 'MXN' | 'COP';

interface Aporte {
  id: string;
  metaId: string;
  usuarioId: string;
  monto: number;
  metodo: AporteMetodo;
  estado: AporteEstado;
  createdAt: string;
  updatedAt: string;
}

interface AporteCardProps {
  aporte: Aporte;
  moneda: MetaMoneda;
  aportante?: string;
  vacaNombre?: string;
  onApprove?: (aporteId: string) => void;
  onReject?: (aporteId: string) => void;
}

const estadoVariants: Record<
  AporteEstado,
  'success' | 'warning' | 'error'
> = {
  EN_REVISION: 'warning',
  APROBADO: 'success',
  RECHAZADO: 'error',
};

const metodoLabels: Record<AporteMetodo, string> = {
  TRANSFERENCIA: 'Transferencia',
  EFECTIVO: 'Efectivo',
  TARJETA: 'Tarjeta',
};

function formatMoney(amount: number, currency: MetaMoneda) {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency,
  }).format(amount);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date));
}

function AporteCard({
  aporte,
  moneda,
  aportante,
  vacaNombre,
  onApprove,
  onReject,
}: AporteCardProps) {
  const pendiente = aporte.estado === 'EN_REVISION';

  return (
    <article className="aporte-card">
      <div className="aporte-card__header">
        <div>
          <p className="aporte-card__label">Aporte realizado</p>

          <h3 className="aporte-card__amount">
            {formatMoney(aporte.monto, moneda)}
          </h3>
        </div>

        <Badge variant={estadoVariants[aporte.estado]}>
          {aporte.estado.replace('_', ' ')}
        </Badge>
      </div>

      <div className="aporte-card__details">
        {vacaNombre && (
          <p>
            <strong>Vaca:</strong> {vacaNombre}
          </p>
        )}

        {aportante && (
          <p>
            <strong>Aportó:</strong> {aportante}
          </p>
        )}

        <p>
          <strong>Método:</strong> {metodoLabels[aporte.metodo]}
        </p>

        <p>
          <strong>Fecha:</strong> {formatDate(aporte.createdAt)}
        </p>
      </div>

      {pendiente && (onApprove || onReject) && (
        <div className="aporte-card__actions">
          {onApprove && (
            <Button
              onClick={() => onApprove(aporte.id)}
            >
              Aprobar
            </Button>
          )}

          {onReject && (
            <Button
              variant="outline"
              onClick={() => onReject(aporte.id)}
            >
              Rechazar
            </Button>
          )}
        </div>
      )}
    </article>
  );
}

export default AporteCard;