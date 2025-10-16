import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import CatchingPokemonIcon from '@mui/icons-material/CatchingPokemon';

const Navbar = () => {
  return (
    <AppBar position="sticky" sx={{ bgcolor: '#d32f2f' }}> 
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <CatchingPokemonIcon sx={{ mr: 1, color: 'white' }} />
            <Typography variant="h6" component="div">
                <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
                    PokeListing App
                </Link>
            </Typography>
        </Box>
        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/pokemons">
          Listado
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;