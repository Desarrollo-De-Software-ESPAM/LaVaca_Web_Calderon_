import Logo from '../atoms/Logo';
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
          <Logo size={48} />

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