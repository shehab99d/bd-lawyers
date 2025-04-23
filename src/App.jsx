import { Outlet } from 'react-router-dom';
import Loader from './Pages/Loader/Loader';
import {Helmet} from "react-helmet";
import Favicon from 'react-favicon';


function App() {
  return (
    <div className='max-w-7xl mx-auto px-4'>
      <Favicon url="/favicon.ico"/><object data="" type=""></object>
      <Loader></Loader>
      <Outlet />
    </div>
  );
}

export default App;
