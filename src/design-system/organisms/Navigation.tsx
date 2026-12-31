import Button from '../atoms/Button';
import Logo from '../atoms/Logo';
import './Navigation.scss';

export interface NavigationItem<T extends string> {
  id: T;
  label: string;
}

interface NavigationProps<T extends string> {
  items: NavigationItem<T>[];
  activeId: T;
  userName: string;
  onNavigate: (id: T) => void;
  onLogout: () => void;
}

function Navigation<T extends string>({
  items,
  activeId,
  userName,
  onNavigate,
  onLogout,
}: NavigationProps<T>) {
  return (
    <header className="navigation">
      <div className="navigation__content">
        <p className="navigation__brand">
          <Logo size={36} />
          LaVaca
        </p>

        <nav className="navigation__items" aria-label="Navegación principal">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`navigation__item ${
                item.id === activeId ? 'navigation__item--active' : ''
              }`.trim()}
              aria-current={item.id === activeId ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navigation__user">
          <span>{userName}</span>
          <Button variant="outline" onClick={onLogout}>
            Cerrar sesión
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Navigation;
