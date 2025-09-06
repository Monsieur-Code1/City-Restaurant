import { useRoutes } from 'react-router-dom';
import Header from './components/Header';
import { ProductsContext } from './context/DataContext';
import './index.css';
import { RoutesProject } from './Routes/routesProject';
import Footer from './components/Footer';
export default function App() {
  const RouterProject = useRoutes(RoutesProject);
  return (
    <ProductsContext>
      <div className='App'>
        <Header />
        {RouterProject}
        <Footer/>
      </div>
    </ProductsContext>
  );
}
