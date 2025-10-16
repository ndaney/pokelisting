import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.tsx';
import Home from './pages/Home.tsx';
import PokemonList from './pages/PokemonList.tsx';
import PokemonDetail from './pages/PokemonDetail.tsx';
import '@fontsource/roboto/300.css'; 
import './index.css'; 

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: 'pokemons',
        element: <PokemonList />,
      },
      {
        path: 'pokemons/:pokemonId', 
        element: <PokemonDetail />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);