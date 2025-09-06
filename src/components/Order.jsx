import styles from '../Styles/Cart.module.css';
import { useProducts } from '../context/DataContext';
import PaymentBill from './BaymentBill';
export default function Order() {
  const { product, dispatch } = useProducts();
  const TotalPrice = product.reduce((acc, current) => {
    return Number(acc) + Number(current.priceAfter * current.quantity);
  }, 0);
  return (
    <div>
      <h2 className={styles.title}>فاتورة الطلبات</h2>
      <div className='table-responsive'>
        <table className='table-border' dir='rtl'>
          <thead className={styles.trTitleMenu}>
            <tr>
              <th className={`${styles.product} ${styles.footer}`}>التسلسل</th>
              <th className={`${styles.productMeal} ${styles.footer}`}>اسم الوجبة</th>
              <th className={`${styles.productMeal} ${styles.footer}`}> الكمية</th>
              <th className={`${styles.product} ${styles.footer}`}>السعر</th>
              <th className={`${styles.product} ${styles.footer}`}>الصورة</th>
              <th className={`${styles.product} ${styles.footer}`}>حذف وجبة</th>
            </tr>
          </thead>
          <tbody>
            {product.map((el, index) => {
              return (
                <tr key={index} className={styles.tr}>
                  <td className={styles.product}>{index + 1}</td>
                  <td className={styles.productMeal}>{el.name}</td>
                  <td className={styles.productMeal}>{el.quantity}</td>
                  <td className={styles.product}>{Number(el.priceAfter * el.quantity)}EGP</td>
                  <td className={styles.product}>
                    <img src={el.image} alt={el.name} />
                  </td>
                  <td className={styles.delete} onClick={() => dispatch({ type: 'delete', payload: el.id })}>
                    ❌
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className='bg-warning'>
            <tr>
              <td className={`${styles.product} ${styles.total}`} colSpan={2}>
                الاجمالي
              </td>
              <td className={`${styles.product} ${styles.total}`} colSpan={2}>
                {Number(TotalPrice)}EGP
              </td>
              <td colSpan={2} className={styles.delete1} onClick={() => dispatch({ type: 'cancelOrder' })}>
                الغاء الطلب
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <h3>سداد الفاتورة</h3>
      <div>
        <PaymentBill />
      </div>
    </div>
  );
}
