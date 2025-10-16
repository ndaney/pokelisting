import React, { useState, useEffect } from 'react';
import PokemonCard from '../components/PokemonCard';
import { Container, Typography, Grid, CircularProgress, Box, Button } from '@mui/material';

const LIMIT = 20;

interface PokemonResult {
  name: string;
  url: string;
}

interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonResult[];
}

const PokemonList: React.FC = () => {
  const [pokemons, setPokemons] = useState<PokemonResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const fetchPokemons = async (currentOffset: number) => {
    setLoading(true);
    try {
      const url = `https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${currentOffset}`;
      const response = await fetch(url);
      const data: PokemonListResponse = await response.json(); 
      
      setPokemons(data.results);
      setTotalCount(data.count);
    } catch (error) {
      console.error('Error fetching Pokemon list:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemons(offset);
  }, [offset]);

  const handleNextPage = () => {
    setOffset(prev => prev + LIMIT);
  };

  const handlePrevPage = () => {
    setOffset(prev => Math.max(0, prev - LIMIT));
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h3" component="h1" gutterBottom align="center" color="warning">
        Listado de Pokémones
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress size={60} />
        </Box>
      ) : (
        <>
          <Grid container spacing={3} justifyContent="center"> 
            {pokemons.map(pokemon => (
              <Grid 
                item 
                xs={12} sm={6} md={4} lg={3}
                key={pokemon.name} 
                sx={{ display: 'flex', justifyContent: 'center' }}
              >
                <PokemonCard pokemonName={pokemon.name} pokemonUrl={pokemon.url} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 4, mb: 4 }}>
            <Button
              variant="contained"
              color="error"
              disabled={offset === 0}
              onClick={handlePrevPage}
            >
              Anterior
            </Button>
            <Typography variant="body1" sx={{ alignSelf: 'center' }}>
                Mostrando {offset + 1} - {Math.min(offset + LIMIT, totalCount)} de {totalCount} Pokémon
            </Typography>
            <Button
              variant="contained"
              color="error"
              disabled={offset + LIMIT >= totalCount}
              onClick={handleNextPage}
            >
              Siguiente
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
};

export default PokemonList;