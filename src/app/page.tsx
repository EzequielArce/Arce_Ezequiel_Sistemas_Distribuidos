import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirige al usuario de "/" a "/pokedex"
  redirect('/pokedex');
  return null; 
}
