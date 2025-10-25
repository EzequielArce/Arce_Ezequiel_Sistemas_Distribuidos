import Link from 'next/link';

type PokemonItemProps = {
  name: string;
  url: string;
};

export default function PokemonItem({ name, url }: PokemonItemProps) {
  //const id = url.split("/").filter(Boolean).pop(); // extrae el ID desde la URL
  const parts = url.split('/'); 
  const id = parts[parts.length - 2];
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
  };

  const cardHoverStyle: string = `
    .pokemon-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
  `;

  return (
    // 'Link' envuelve la tarjeta para hacerla clickeable
    <>
      {/* Estilos en Next.js para :hover */}
      <style>{cardHoverStyle}</style>
      <Link
        href={`/pokedex/${id}`}
        className="pokemon-card" // Clase para el :hover
        style={cardStyle}
      >
        <strong style={{ textTransform: 'capitalize' }}>
          {name}
        </strong>
      </Link>
    </>
  );
}