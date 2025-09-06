import '../Styles/Contact.css';
import { useNavigate } from 'react-router-dom';
export default function Contact() {
  const navigate = useNavigate()
  return (
    <div className='AppContact '>
      <h3>للتواصل معنا او الشكاوي</h3>
      <form className=' form AppForm'>
        <div className='form-group'>
          <label className='block mb-1'>الاسم</label>
          <input type='text' className='form-control' placeholder='أدخل اسمك' />
        </div>
        <div className='form-group'>
          <label className='block mb-1'>رقم الهاتف</label>
          <input type='text' className='form-control' placeholder='أدخل رقم الهاتف' />
        </div>
        <div className='form-group'>
          <label className='block mb-1'>البريد الإلكتروني</label>
          <input type='email' className='form-control' placeholder='example@email.com' />
        </div>
        <div className='form-group'>
          <label className='block mb-1'>الرسالة</label>
          <br />
          <textarea className='form-control' placeholder='اكتب رسالتك هنا...'></textarea>
        </div>
        <button type='submit' className='btn btn-primary m-3'>
          إرسال
        </button>
      </form>
      <button className='m-4 btn btn-outline-primary' onClick={() => navigate('/Products')}>العودة لصفحة المنتجات</button>
    </div>
  );
}
