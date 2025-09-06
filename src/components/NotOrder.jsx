import { useNavigate } from 'react-router-dom';
import menu from '../svg/reshot-icon-orders-SA9HJC27ED.svg';
export default function NotOrder() {
  const navigate = useNavigate();
  return (
    <div style={{ color: 'white' }} className='d-flex flex-column justify-content-center align-items-center'>
      <h1 >طلباتي</h1>
      <h2 style={{marginTop:"20px"}}> لم تضيف شئ بعد</h2>
      <div> مستني ايه؟ يلا اطلب الان ونجيلك لحد البيت</div>
      <div>لا تجوع نفسك وعندنا كل ما لذل و طاب</div>

      <button className='m-4 btn btn-primary' onClick={() => navigate('/Products')}>
        يلا اطلب الان
      </button>
    
    </div>
  );
}
