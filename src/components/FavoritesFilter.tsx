import { Heart } from 'lucide-react';

interface FavoritesFilterProps {
  active: boolean;
  count: number;
  onToggle: () => void;
}

export function FavoritesFilter({ active, count, onToggle }: FavoritesFilterProps) {
  return (
    <button
      type="button"
      className={`favorites-filter${active ? ' is-active' : ''}`}
      aria-pressed={active}
      onClick={onToggle}
    >
      <Heart
        size={17}
        fill={active ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
      <span>Favorites</span>
      <span className="favorites-filter__count" aria-hidden="true">
        {count}
      </span>
    </button>
  );
}
