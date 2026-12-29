import { useState } from 'react';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import './SearchBar.scss';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
}

function SearchBar({
  placeholder = 'Buscar vacas...',
  onSearch,
}: SearchBarProps) {
  const [search, setSearch] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = search.trim();

    if (value) {
      onSearch(value);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Input
        label="Buscar"
        placeholder={placeholder}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <Button type="submit" disabled={!search.trim()}>
        Buscar
      </Button>
    </form>
  );
}

export default SearchBar;