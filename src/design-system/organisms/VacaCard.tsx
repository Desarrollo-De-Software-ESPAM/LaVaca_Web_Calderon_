import Button from '../atoms/Button';
import ProgressBar from '../molecules/ProgressBar';
import StatusBadge from '../molecules/StatusBadge';

import './VacaCard.scss';

type MetaMoneda = 'USD' | 'EUR' | 'MXN' | 'COP';

type MetaEstado =
  | 'BORRADOR'
  | 'ABIERTA'
  | 'CERRADA'
  | 'COMPLETADA'
  | 'CANCELADA';

interface VacaMeta {
  id: string;
  nombre: string;
  descripcion?: string;
  imagenes: string[];
  montoMeta: number;
  moneda: MetaMoneda;
  fechaLimite: string;
  participantes: string[];
  estado: MetaEstado;
}

interface VacaProgress {
  totalAportado: number;
  restante: number;
  porcentaje: number;
}

interface VacaCardProps {
  meta: VacaMeta;
  progreso: VacaProgress;
  onViewDetails?: (metaId: string) => void;
}

function formatMoney(amount: number, currency: MetaMoneda) {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency,
  }).format(amount);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
  }).format(new Date(`${date}T00:00:00`));
}

function VacaCard({
  meta,
  progreso,
  onViewDetails,
}: VacaCardProps) {
  return (
    <article className="vaca-card">
      {meta.imagenes.length > 0 ? (
        <img
          className="vaca-card__image"
          src={meta.imagenes[0]}
          alt={`Imagen de ${meta.nombre}`}
        />
      ) : (
        <div className="vaca-card__image-placeholder">
          Sin imagen disponible
        </div>
      )}

      <div className="vaca-card__content">
        <div className="vaca-card__header">
          <h3 className="vaca-card__title">
            {meta.nombre}
          </h3>

          <StatusBadge status={meta.estado} />
        </div>

        {meta.descripcion && (
          <p className="vaca-card__description">
            {meta.descripcion}
          </p>
        )}

        <div className="vaca-card__progress">
          <ProgressBar
            value={progreso.porcentaje}
            max={100}
            label="Recaudación"
          />
        </div>

        <div className="vaca-card__amounts">
          <p>
            <strong>
              {formatMoney(progreso.totalAportado, meta.moneda)}
            </strong>
            {' '}recaudados de{' '}
            {formatMoney(meta.montoMeta, meta.moneda)}
          </p>

          <p>
            Restante: {formatMoney(progreso.restante, meta.moneda)}
          </p>
        </div>

        <div className="vaca-card__details">
          <p>
            Fecha límite: {formatDate(meta.fechaLimite)}
          </p>

          <p>
            Participantes: {meta.participantes.length}
          </p>
        </div>

        {onViewDetails && (
          <Button
            variant="outline"
            onClick={() => onViewDetails(meta.id)}
          >
            Ver detalles
          </Button>
        )}
      </div>
    </article>
  );
}

export default VacaCard;