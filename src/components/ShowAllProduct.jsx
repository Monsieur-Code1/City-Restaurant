import { useProducts } from '../context/DataContext';
import styles from '../Styles/AllProducts.module.css';
import DataParamsForAllProducts from './DataParamsForAllProducts';
export default function ShowAllProduct() {
  const { AllProducts, dispatch, product, statusFilter } = useProducts();

  return (
    <div className='text-center'>
      <div className={styles.AppContainer}>
        {/* ================================== */}
        {/* ================================== */}
        {statusFilter === 'AllProduct' &&
          AllProducts.map((el) => {
            return <DataParamsForAllProducts key={el.id} el={el} />;
          })}
        {/* ================================== */}
        {statusFilter === 'Meals' &&
          AllProducts.filter((el) => el.type === 'meal').map((el) => {
            return <DataParamsForAllProducts key={el.id} el={el} />;
          })}
        {/* ================================== */}
        {statusFilter === 'Desserts' &&
          AllProducts.filter((el) => el.type === 'dessert').map((el) => {
            return <DataParamsForAllProducts key={el.id} el={el} />;
          })}
        {/* ================================== */}
        {statusFilter === 'Drinks' &&
          AllProducts.filter((el) => el.type === 'drink').map((el) => {
            return <DataParamsForAllProducts key={el.id} el={el} />;
          })}
        {/* ================================== */}
        {/* ================================== */}
      </div>
    </div>
  );
}
