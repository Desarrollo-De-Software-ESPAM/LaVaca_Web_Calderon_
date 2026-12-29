import SearchBar from '../molecules/SearchBar';
import './Header.scss';

interface HeaderProps {
  onSearch: (value: string) => void;
}

function Header({ onSearch }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__content">

        <div className="header__brand">
          <div className="header__logo" aria-hidden="true">
            LV
          </div>

          <div className="header__identity">
            <p className="header__name">LaVaca</p>
            <p className="header__tagline">
              Juntos hacemos realidad nuestras metas.
            </p>
          </div>
        </div>

        <div className="header__search">
          <SearchBar
            placeholder="Buscar vacas..."
            onSearch={onSearch}
          />
        </div>

      </div>
    </header>
  );
}

export default Header;