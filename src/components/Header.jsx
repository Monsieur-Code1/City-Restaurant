import { NavLink } from 'react-router-dom';
import cart from '../svg/cart-plus.svg';
import { useProducts } from '../context/DataContext';
export default function Header() {
  const { product, dispatch } = useProducts();
  const NumberOrder=product.reduce((acc,current)=>{
     return Number(acc + current.quantity)
   },0)
  return (
    <nav
      className='navbar navbar-expand-lg navbar-light bg-light border-bottom'
      style={{ fontFamily: 'FontNew', position: 'sticky', top: '0', zIndex: '99', height: '70px' }}>
      <div className='container-fluid'>
        <NavLink className='navbar-brand me-4 ' to='/'>
          مطعم المدينة
        </NavLink>

        {/* زر الموبايل */}
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarNav'
          aria-controls='navbarNav'
          aria-expanded='false'
          aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon ' />
        </button>

        {/* الروابط */}
        <div className='collapse navbar-collapse bg-light ' id='navbarNav'>
          <ul className='navbar-nav ms-auto mb-2 mb-lg-0'>
            <li className='nav-item'>
              <NavLink className=' btn btn-outline-info ms-3 nav-link' to='/'>
                الصفحة الرئيسية
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink className=' btn btn-outline-info ms-3 nav-link' to='/Products'>
                المنتجات
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink className='btn btn-outline-info ms-3 nav-link' to='/Cart'>
                <img src={cart} alt='cart' style={{ width: '50px', height: '30px' }} />
                {product.length > 0 ? (
                  <span
                    style={{
                      color: 'white',
                      background: 'red',
                      borderRadius: '50%',
                      border: '1px solid black',
                      verticalAlign: -11,
                      width: '20px',
                      padding: '3px',
                    }}>
                    {NumberOrder}
                  </span>
                ) : (
                  <span></span>
                )}
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink className='btn btn-outline-info ms-3 nav-link' to='/Contact'>
                التواصل
              </NavLink>
            </li>
          </ul>

          {/* <div className='d-flex'>
            <NavLink className='btn btn-outline-info ms-2' to='/login' >
              Login
            </NavLink>
            <NavLink className='btn btn-outline-info ms-2' to='/register' >
              Register
            </NavLink>
          </div>  */}
        </div>
      </div>
    </nav>
  );
}
