import { createContext, useContext, useReducer, useState } from 'react';
import { AllProductsExist } from '../Data/AllProductsExist';
const DataContext = createContext(null);
const initialValueCart = {
  product: [],
  darkMode: false,
  statusFilter: 'AllProduct',
};
function reducer(state, action) {
  switch (action.type) {
    case 'add':
      const exist = state.product.find((p) => p.id === action.payload.id);
      if (exist) {
        return {
          ...state,
          product: state.product.map((p) => (p.id === action.payload.id ? { ...p, quantity: p.quantity + 1 } : p)),
        };
      } else {
        return {
          ...state,
          product: [...state.product, { ...action.payload, quantity: 1 }],
        };
      }

    case 'delete':
      return {
        ...state,
        product: state.product
          .map((el) => (el.id === action.payload ? { ...el, quantity: el.quantity - 1 } : el))
          .filter((el) => el.quantity > 0),
      };
    case 'cancelOrder':
      return { ...state, product: [] };

    case 'darkMode':
      return { ...state, darkMode: !darkMode };
    case 'AllProduct':
      return { ...state, statusFilter: 'AllProduct' };
    case 'Drinks':
      return { ...state, statusFilter: 'Drinks' };
    case 'Meals':
      return { ...state, statusFilter: 'Meals' };
    case 'Desserts':
      return { ...state, statusFilter: 'Desserts' };
  }
}

function ProductsContext({ children }) {
  const [{ product, darkMode, statusFilter }, dispatch] = useReducer(reducer, initialValueCart);
  const [AllProducts, setAllProducts] = useState(AllProductsExist);

  return (
    <DataContext.Provider value={{ product, darkMode, dispatch, AllProducts, setAllProducts, statusFilter }}>
      {children}
    </DataContext.Provider>
  );
}
function useProducts() {
  const context = useContext(DataContext);
  if (context === undefined) throw new Error('ProductsContext was used outside the Data Provider');
  return context;
}

export { ProductsContext, useProducts };
