import { Outlet } from 'react-router-dom';
import Loader from './Pages/Loader/Loader';


function App() {
  return (
    <div className='max-w-7xl mx-auto px-4'>
      <Loader></Loader>
      {/* Optional: Navbar, Footer */}
      <Outlet /> {/* Child route ekhane render hobe */}
    </div>
  );
}

export default App;
