export default function PokemonSkeleton() {
  const cardStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.5rem',
    width: '180px',
    height: '74px', // Altura fija para que coincida con el item real
    backgroundColor: '#eee',
  };

  return <div style={cardStyle}></div>;
}