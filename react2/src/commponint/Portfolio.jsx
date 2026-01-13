import avataaars from '../assets/avataaars.svg';
import { FaStar } from 'react-icons/fa';
import './Portfolio.css';

function Portfolio() {
  return (
    < >
    <div className='por'>
      {/* الصورة في الوسط */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '60vh',
        }}
      >
        <img src={avataaars} alt="Avatar" width="15%" />
      </div>

      {/* العنوان */}
      <h1
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        height:'1vh'
        }}
        className="text-uppercase mb-5"
      >
        Start Bootstrap
      </h1>

      {/* Divider بالنجمة */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <FaStar size={40} color="withe" />
      </div>
      
       <div   style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '20px',
        }}>
        <p className='masthead-subheading font-weight-light mb-0'>Graphic Artist - Web Designer - Illustrator</p>
       </div>
      </div>
    </>
  );
}

export default Portfolio;
