📚 PokeListing App
Una aplicación web responsive para explorar y visualizar el catálogo de Pokémon, construida con React y utilizando la PokeAPI.

🚀 Características Principales
Este proyecto implementa la navegación, el consumo de API y un diseño modular y responsive, cumpliendo con los siguientes requisitos:

Característica	Descripción
Listado Paginado: Consume datos de la PokeAPI, mostrando 20 Pokémon por página con funcionalidad de paginación.
Vista de Detalle: Muestra información detallada de cada Pokémon (ID, imagen, tipos, peso, altura, habilidades).
Navegación: Implementada con React Router DOM, permitiendo la navegación fluida entre el Home, Listado y Detalle.
Diseño: Sitio totalmente Responsive, adaptándose correctamente a dispositivos móviles, tablets y desktop.

🛠️ Tecnologías Utilizadas
Tecnología	Propósito
React	Biblioteca principal para la construcción de la interfaz de usuario.
Vite	Empaquetador y herramienta de desarrollo rápida.
TypeScript	Lenguaje de programación para tipado estático y robustez del código.
Material UI (MUI)	Librería de componentes UI (Botones, Cards, Grid) para un diseño moderno y responsive.
React Router DOM	Gestión del sistema de ruteo y navegación de la aplicación.
PokeAPI	Fuente de datos pública para obtener toda la información de los Pokémon.

⚙️ Instalación y Puesta en Marcha
Sigue estos pasos para clonar el repositorio y ejecutar la aplicación en tu entorno local.

1. Clonar el Repositorio
Abre tu terminal y ejecuta:

Bash

git clone git@github.com:ndaney/pokelisting.git .

2. Instalación de Dependencias
Instala todas las librerías necesarias, incluyendo React Router DOM y Material UI:

Bash

npm install
3. Ejecutar la Aplicación
Inicia el servidor de desarrollo. La aplicación estará disponible en http://localhost:5173/ (o el puerto que asigne Vite).

Bash

npm run dev
📄 Estructura del Proyecto
El proyecto sigue una estructura modular estándar para facilitar la escalabilidad:

src/
├── components/         # Componentes reutilizables (Navbar, PokemonCard)
├── pages/              # Vistas principales (Home, PokemonList, PokemonDetail, FavoritesPage (si existe))
├── assets/             # Archivos estáticos como logos (si usas la carpeta)
├── index.css           # Estilos globales (fondo temático)
├── main.tsx            # Punto de entrada y configuración de rutas (React Router DOM)
└── App.tsx             # Componente de layout principal
