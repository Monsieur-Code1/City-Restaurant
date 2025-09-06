import { useState } from 'react';

export default function PaymentBill() {
  const [form, setForm] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('تم إرسال الدفع بنجاح ✅');
    console.log(form);
  }

  return (
    <form onSubmit={handleSubmit} className='d-flex flex-wrap align-items-center gap-2 p-3 border rounded'>
      {/* الاسم */}
      <div className='form-group d-flex align-items-center gap-2'>
        <label className='mb-0'>الاسم:</label>
        <input
          type='text'
          name='name'
          className='form-control'
          style={{ width: '200px' }}
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      {/* رقم البطاقة */}
      <div className='form-group d-flex align-items-center gap-2'>
        <label className='mb-0'>رقم البطاقة:</label>
        <input
          type='text'
          name='cardNumber'
          className='form-control'
          style={{ width: '200px' }}
          maxLength='16'
          value={form.cardNumber}
          onChange={handleChange}
          required
        />
      </div>

      {/* تاريخ الانتهاء */}
      <div className='form-group d-flex align-items-center gap-2'>
        <label className='mb-0'>انتهاء:</label>
        <input
          type='text'
          name='expiry'
          className='form-control'
          style={{ width: '100px' }}
          placeholder='MM/YY'
          value={form.expiry}
          onChange={handleChange}
          required
        />
      </div>

      {/* CVV */}
      <div className='form-group d-flex align-items-center gap-2'>
        <label className='mb-0'>CVV:</label>
        <input
          type='password'
          name='cvv'
          className='form-control'
          style={{ width: '80px' }}
          maxLength='3'
          value={form.cvv}
          onChange={handleChange}
          required
        />
      </div>

      {/* زر الدفع */}
      <button type='submit' className='btn btn-success'>
        دفع الآن
      </button>
    </form>
  );
}
