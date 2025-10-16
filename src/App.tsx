import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar'; 

function App() {
  return (
    <>
      <Navbar /> 
      <main style={{ padding: '20px', backgroundColor: 'transparent' }}>
        <Outlet />
      </main>
    </>
  );
}

export default App;