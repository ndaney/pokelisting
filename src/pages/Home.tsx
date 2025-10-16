import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container maxWidth="lg" sx={{ textAlign: 'center', mt: 4 }}>
      <Box 
        sx={{ 
          my: 4,
          p: 3, 
          backgroundColor: 'rgba(245, 240, 180, 0.85)', 
          borderRadius: 2, 
          boxShadow: 3, 
        }}
      >
        <Typography 
          variant="h2" 
          component="h1" 
          gutterBottom 
          color="primary" 
          sx={{
            fontFamily: 'Bebas Neue, sans-serif', 
            fontSize: { xs: '3rem', md: '5rem' }, 
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.4)',
            fontWeight: 700,
          }}
        >
          ¡Bienvenido a PokeListing App!
        </Typography>
        <Typography variant="body1" paragraph>
          Utiliza el botón para explorar el listado de Pokémon.
        </Typography>
        </Box>
      <Button 
        variant="contained" 
        color="error" 
        size="large"
        component={Link} 
        to="/pokemons"
      >
        Ir al Listado
      </Button>
    </Container>
  );
};

export default Home;