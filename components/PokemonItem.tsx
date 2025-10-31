import Link from 'next/link';
import  { useAddFavorite, useRemoveFavorite} from "@/app/hooks/useFavorites"
import { FavoriteDetails } from '@/app/lib/database';
import FavoriteButton from './FavoriteButton'

type PokemonItemProps = {
  name: string;
  url: string;
  isFavorite: boolean;
};

export interface PokemonDetails {
  id: string;
  name: string;
  sprites: {
    front_default: string;
  };
  types: { type: { name: string } }[];
  height: number;
  weight: number;
}


export default function PokemonItem({ name, url, isFavorite}: PokemonItemProps) {
  const parts = url.split('/'); 
  const id = parseInt(parts.slice(-2)[0], 10);
  const cardStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.5rem',
    width: '180px',
    textAlign: 'center',
    textDecoration: 'none',
    color: 'black',
    backgroundColor: '#f9f9f9',
    transition: 'transform 0.2s, box-shadow 0.2s',
    position: 'relative',
  };

  const addMutation = useAddFavorite();
  const removeMutation = useRemoveFavorite();

  const handleRemove = () => {
        removeMutation.mutate(id);
  };

  const favorite : FavoriteDetails = {
    id: id,
    name: name,
    url: url,
  }
  const handleAdd = () => {
        addMutation.mutate(favorite);
  }

  const handleToggleFavorite = (e: React.MouseEvent) =>{
    e.preventDefault(); //Para evitar navegar a la pag del pokemon cuando doy click en el boton
    e.stopPropagation();
    if(isFavorite){
      removeMutation.mutate(id);
    } else {
      addMutation.mutate(favorite);
    }
  };

  const cardHoverStyle: string = `
    .pokemon-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
  `;

  return (
    <>
      <style>{cardHoverStyle}</style>
      <Link
        href={`/pokedex/${id}`}
        className="pokemon-card"
        style={cardStyle}
      >
        <strong style={{ textTransform: 'capitalize' }}>
          {name}
        </strong>
        <div className="absolute bottom-2 right-2 z-10">
          <FavoriteButton isFavorite={isFavorite} onToggle={handleToggleFavorite}/>
        </div>
      </Link>
    </>
  );
}