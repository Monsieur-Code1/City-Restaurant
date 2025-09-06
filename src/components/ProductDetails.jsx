import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import styles from '../Styles/product.module.css';
import { useProducts } from '../context/DataContext';

export default function ProductDetails() {
  const { dispatch, statusFilter, product } = useProducts();
  const navigate = useNavigate();
  // ================================================
  // ==SearchParams
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  // const id = Number(searchParams.get('id'));
  const name = searchParams.get('name');
  const priceBefore = searchParams.get('priceBefore');
  const priceAfter = searchParams.get('priceAfter');
  const image = searchParams.get('image');
  const description = searchParams.get('description');
  const benefits = searchParams.get('benefits');

  // ================================================
  return (
    <div>
      {/* ==== */}
      <div className={styles.container}>
        <div className={styles.img}>
          <img src={image} alt={name} />
        </div>
        <div className={styles.content}>
          <h2>{name}</h2>
          <div className={styles.prices}>
            <div>
              <span className={styles.priceAfter}>{priceAfter}$</span>
              <span className={styles.priceBefore}>{priceBefore}$</span>
            </div>
            <h3 dir='rtl'>السعر:</h3>
          </div>
          <div className={styles.buy}>
            {/* <button className='btn btn-danger' onClick={() => dispatch({ type: 'delete', payload: Number(id) })}>
              -
            </button> */}
            <span>
              {product.find((p) => p.id == id) ? (
                <button className='btn btn-danger' onClick={() => dispatch({ type: 'delete', payload: Number(id) })}>
                  -
                </button>
              ) : null}
            </span>
            <span dir='rtl'>
              الكمية:
              <span style={{color:"blue",fontWeight:"bolder"}}>{product.find((p) => p.id == id)?.quantity || 0}</span>
            </span>

            <button
              className={styles.AddButton}
              onClick={() =>
                dispatch({
                  type: 'add',
                  payload: {
                    id: Number(id),
                    name: name,
                    priceAfter: Number(priceAfter),
                    image: image,
                  },
                })
              }>
              +
            </button>
          </div>
        </div>
      </div>
      {/* ==== */}
      <hr />
      {/* ==== */}
      <div dir='rtl' className={styles.description}>
        <p style={{ color: 'red' }}>{description}</p>
        <p>{benefits}</p>
      </div>
      {/* ==== */}
      <div className={styles.buttonBack}>
        <button className='btn btn-warning' onClick={() => navigate(-1)}>
          عودة &rarr;
        </button>
      </div>
    </div>
  );
}
