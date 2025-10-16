import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, CardMedia, CircularProgress, } from '@mui/material';
import { Link } from 'react-router-dom';

interface PokemonTypeSlot {
  type: {
    name: string;
    url: string;
  };
}

interface PokemonDetailResponse {
    id: number;
    name: string;
    sprites: {
        front_default: string | null;
    };
    types: PokemonTypeSlot[];
}

interface PokemonData {
  id: number;
  name: string;
  image: string;
  types: string[];
}

interface PokemonCardProps {
  pokemonName: string;
  pokemonUrl: string;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemonName, pokemonUrl }) => {
  const [pokemon, setPokemon] = useState<PokemonData | null>(null);
  const [loading, setLoading] = useState(true);

  const idMatch = pokemonUrl.match(/\/(\d+)\/$/);
  const pokemonId = idMatch ? idMatch[1] : null;

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      try {
        const response = await fetch(pokemonUrl);
        const data: PokemonDetailResponse = await response.json(); 
        
        setPokemon({
          id: data.id,
          name: data.name,
          image: data.sprites.front_default || 'https://via.placeholder.com/150?text=No+Image',
          types: data.types.map((typeSlot) => typeSlot.type.name),
        });
      } catch (error) {
        console.error('Error fetching data for', pokemonName, error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonDetails();
  }, [pokemonUrl, pokemonName]);

  if (loading) {
    return (
      <Card sx={{ maxWidth: 300, minHeight: 250, m: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress size={30} />
      </Card>
    );
  }

  if (!pokemonId || !pokemon) {
    return <Typography color="error">Error al cargar datos.</Typography>;
  }

  return (

    <Link to={`/pokemons/${pokemon.id}`} style={{ textDecoration: 'none', width: '100%' }}>
      <Card 
        sx={{ 
          maxWidth: 300,
          minHeight: 250,
          m: 1, 
          transition: '0.2s', 
          backgroundColor: 'rgba(255, 250, 205, 0.95)', 
          '&:hover': { 
            transform: 'scale(1.05)', 
            boxShadow: 6,
            backgroundColor: '#FFFACD', 
          },
          width: '100%'
        }}
      >
        <CardMedia
          component="img"
          height="140"
          image={pokemon.image}
          alt={pokemon.name}
          sx={{ objectFit: 'contain', p: 1 }}
        />
        <CardContent sx={{ textAlign: 'center' }}>
          <Typography variant="h5" component="div" sx={{ textTransform: 'capitalize' }}>
            #{pokemon.id} {pokemon.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
            Tipo(s): {pokemon.types.join(', ')}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PokemonCard;