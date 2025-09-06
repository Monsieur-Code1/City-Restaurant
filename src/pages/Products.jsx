import { Outlet } from 'react-router-dom';
import styles from '../Styles/Products.module.css';
import { useProducts } from '../context/DataContext';
export default function Products() {
  const { dispatch, statusFilter } = useProducts();
  return (
      <div className={styles.App}>
        <div className={styles.AppButtons}>
          <nav className={styles.buttons}>
            <button
              onClick={() => dispatch({ type: 'Drinks' })}
              className={`${statusFilter === 'Drinks' ? styles.buttonActive : styles.button}`}>
              المشروبات
            </button>

            <button
              onClick={() => dispatch({ type: 'Desserts' })}
              className={`${statusFilter === 'Desserts' ? styles.buttonActive : styles.button}`}>
              الحلويات
            </button>

            <button
              onClick={() => dispatch({ type: 'Meals' })}
              className={`${statusFilter === 'Meals' ? styles.buttonActive : styles.button}`}>
              الوجبات
            </button>
            <button
              onClick={() => dispatch({ type: 'AllProduct' })}
              className={`${statusFilter === 'AllProduct' ? styles.buttonActive : styles.button}`}>
              الكل
            </button>
          </nav>
        </div>
        <div className={styles.products}>
          <Outlet />
        </div>
      </div>

  );
}
