import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, CircularProgress, Box, Card, CardContent, CardMedia, Chip, Grid } from '@mui/material';

interface DetailedPokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  image: string;
  types: string[];
  abilities: string[];
}

interface PokemonDetailApi {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string | null;
        other: {
            'official-artwork': {
                front_default: string | null;
            }
        }
    };
    types: { type: { name: string } }[];
    abilities: { ability: { name: string } }[];
}

const getTypeColor = (type: string) => {
  switch (type) {
      case 'grass': return 'success';
      case 'fire': return 'error';
      case 'water': return 'primary';
      case 'electric': return 'warning';
      case 'poison': return 'secondary';
      default: return 'default';
  }
};


const PokemonDetail: React.FC = () => {
  const { pokemonId } = useParams<{ pokemonId: string }>(); 
  const [pokemon, setPokemon] = useState<DetailedPokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pokemonId) return;

    const fetchPokemonDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemonId.toLowerCase()}`;
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Pokémon con ID/Nombre "${pokemonId}" no encontrado.`);
        }

        const data: PokemonDetailApi = await response.json();
        
        setPokemon({
          id: data.id,
          name: data.name,
          height: data.height, 
          weight: data.weight, 
          image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default || 'https://via.placeholder.com/250?text=No+Art',
          types: data.types.map(t => t.type.name),
          abilities: data.abilities.map(a => a.ability.name),
        });
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonDetail();
  }, [pokemonId]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 5, textAlign: 'center' }}>
        <Typography variant="h5" color="error">
          {error}
        </Typography>
        <Typography variant="body1" mt={2}>
            Por favor, revisa la URL o vuelve al listado.
        </Typography>
      </Container>
    );
  }

  if (!pokemon) return null;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Card sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, p: 2, boxShadow: 6 }}>
        <Box sx={{ width: { xs: '100%', md: 300 }, textAlign: 'center' }}>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom 
            sx={{ textTransform: 'capitalize' }}
          >
            #{pokemon.id} {pokemon.name}
          </Typography>
          <CardMedia
            component="img"
            sx={{ width: 250, height: 250, margin: 'auto' }}
            image={pokemon.image}
            alt={pokemon.name}
          />
        </Box>

        <CardContent sx={{ flex: 1, p: { xs: 1, md: 3 } }}>
          <Typography variant="h5" gutterBottom color="primary">
            Datos Generales
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
                <Typography variant="subtitle1" fontWeight="bold" display="inline" mr={1}>
                    Tipo(s):
                </Typography>
                {pokemon.types.map(type => (
                    <Chip 
                        key={type} 
                        label={type} 
                        color={getTypeColor(type) as any} 
                        sx={{ textTransform: 'uppercase', mr: 1, mt: 1 }} 
                    />
                ))}
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body1" fontWeight="bold">
                Altura: 
                <Typography component="span" fontWeight="normal"> {pokemon.height / 10} m</Typography>
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body1" fontWeight="bold">
                Peso: 
                <Typography component="span" fontWeight="normal"> {pokemon.weight / 10} kg</Typography>
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle1" fontWeight="bold" mt={2} gutterBottom>
                Habilidades:
              </Typography>
              <Box>
                {pokemon.abilities.map(ability => (
                  <Chip 
                    key={ability} 
                    label={ability} 
                    variant="outlined" 
                    size="medium"
                    sx={{ textTransform: 'capitalize', mr: 1, mt: 1 }} 
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default PokemonDetail;