import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search games…',
}: SearchBarProps) {
  return (
    <div className="search-bar" role="search">
      <Search className="search-bar__icon" size={18} aria-hidden="true" />
      <input
        className="search-bar__input"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) onChange('');
        }}
        placeholder={placeholder}
        aria-label="Search games by title"
      />
      {value ? (
        <button
          type="button"
          className="search-bar__clear"
          aria-label="Clear search"
          onClick={() => onChange('')}
        >
          <X size={15} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
