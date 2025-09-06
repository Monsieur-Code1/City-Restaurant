// import Media from '../../public/img/media.png';
import { useNavigate } from 'react-router-dom';
import Media from '/img/burger.png';
import styles from '../Styles/Home.module.css';
export default function Home() {
  const navigate=useNavigate()
  return (
    <div className={styles.App}>
      <div>
        <h1 className={styles.title}>مطعم المدينة</h1>
      </div>
      <div className={styles.Home}>
        <div className={styles.img}>
          <img src={Media} alt='Media' />
        </div>
        <p className={styles.text}>
          🍔✨ جاهز تعيش تجربة طعم ما تتنسي؟ في مطعمنا، الوجبة مش بس أكل.. دي رحلة نكهة تبدأ من أول لقمة! من أجود
          المكونات الطازة 🔥 لطعم يشبع قلبك قبل معدتك ❤
        </p>
      </div>
      <div className={styles.discount}>
        <span>50%</span>احصل علي خصم علي وجبتك يصل الي
      </div>
      <div>
        <button onClick={() => navigate('/Products')} className='btn btn-outline-warning m-4'>
          الذهاب للمنتجات
        </button>
      </div>
    </div>
  );
}
