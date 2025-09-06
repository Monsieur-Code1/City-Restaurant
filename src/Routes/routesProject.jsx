import { Navigate } from 'react-router-dom';
import ProductDetails from '../components/ProductDetails';
import ShowAllProduct from '../components/ShowAllProduct';
import Cart from '../pages/Cart';
import Contact from '../pages/Contact';
import Home from '../pages/Home';
import PageError from '../pages/PageError';
import Products from '../pages/Products';

// ===========================================

export const RoutesProject = [
  { path: '/', element: <Home /> },
  { path: 'Contact', element: <Contact /> },
  { path: 'Cart', element: <Cart /> },
  { path: '*', element: <PageError /> },
  // ===========
  {
    path: 'Products',
    element: <Products />,
    children: [
      { index: true, element: <Navigate replace to='AllProduct' /> },
      { path: 'AllProduct', element: <ShowAllProduct /> },
      { path: 'AllProduct/:id', element: <ProductDetails /> },
    ],
    // =========
  },
];
