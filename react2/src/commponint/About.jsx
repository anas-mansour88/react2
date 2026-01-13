
import { FaStar } from 'react-icons/fa';
import './About.css'

export default  function About(){
    return <>

    <div className='a'>
      <h1
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            height:'10vh'
            }}
            className="text-uppercase mb-5"
          >
       About
          </h1>
    
           <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
                  <FaStar size={40} color="withe" />
                </div>
                 <div className='title  ' >
                <p>Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                <p>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
                 </div>


                 <a href=" " className='link'>
                        Free Download!
                    </a>

</div>
    </>
}