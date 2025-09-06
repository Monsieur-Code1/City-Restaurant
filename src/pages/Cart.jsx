import NotOrder from '../components/NotOrder';
import Order from '../components/Order';
import { useProducts } from '../context/DataContext';
import styles from '../Styles/Cart.module.css';
export default function Cart() {
  const { product, dispatch } = useProducts();

  return (
    <div className={product.length > 0 ? `${styles.App}` : `${styles.AppLengthZero}`}>
      <div className={styles.container}>{product.length > 0 ? <Order /> : <NotOrder />}</div>
    </div>
  );
}
