import { Link } from 'react-router-dom';
import { useProducts } from '../context/DataContext';
import styles from '../Styles/AllProducts.module.css';
import cart from '../svg/cart-plus.svg';
export default function DataParamsForAllProducts({ el }) {
  const { AllProducts, dispatch, product } = useProducts();
  return (
    <div className={styles.App} key={el.id}> 
      <Link
        to={`${el.id}?name=${el.name}&priceBefore=${el.priceBefore}&priceAfter=${el.priceAfter}&image=${el.image}&description=${el.description}&benefits=${el.benefits}`}>
        <img src={el.image} className={styles.img} alt={el.name} />
      </Link>
      <p>{el.name}</p>
      <div className='d-flex justify-content-around'>
        <span className={styles.priceBefore}>
          {el.priceBefore}
          <span className='m-1'>EGP</span>
        </span>
        <span className={styles.priceAfter}>
          {el.priceAfter} <span>EGP</span>
        </span>
      </div>
      <div className={styles.AppCartAndNumberAdd}>
           <span>{product.find((p) => p.id === el.id)? <button className={styles.btnDelete} onClick={() => dispatch({ type: 'delete', payload: el.id})}>
              -
            </button> :null}</span>
        <span>{product.find((p) => p.id === el.id)?.quantity || null}</span>
        <div>
          <img
            className={styles.cart}
            src={cart}
            alt=''
            onClick={() =>
              dispatch({
                type: 'add',
                payload: {
                  id: el.id,
                  name: el.name,
                  priceAfter: Number(el.priceAfter),
                  image: el.image,
                },
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
