import { Star } from "lucide-react";

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: (e: React.MouseEvent) => void;
};

export default function FavoriteButton({ isFavorite, onToggle }: FavoriteButtonProps) {
  return (
    <button
      onClick={onToggle}
      aria-label={isFavorite ? "Eliminar de favoritos" : "Agregar a favoritos"}
      className="p-1 hover:scale-110 transition-transform"
    >
      <Star
        size={24}
        fill={isFavorite ? "gold" : "none"}
        stroke={isFavorite ? "gold" : "gray"}
      />
    </button>
  );
}