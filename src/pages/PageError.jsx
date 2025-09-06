import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Error from "../svg/PageError/original-7a69eb5b87401ce59325c3291535aebc.gif"
export default function PageError() {
  const Navigate=useNavigate()
  return (
    <>
      <div className='d-flex justify-content-center flex-column align-items-center'>
        <div style={{ width: '50%', height: '300px' }}>
          <img src={Error} alt='not found this page ,happens error' style={{ width: '100%' }} />
        </div>
        <div> نعتذر عن حدوث خطاء اثناء تصفحك للصفحة</div>
        <div className='m-4'>
          <button className='btn btn-outline-primary' onClick={() => Navigate('/Products')}>
            العودة لصفحة المنتجات
          </button>
        </div>
        <Footer />
      </div>
    </>
  );
}
