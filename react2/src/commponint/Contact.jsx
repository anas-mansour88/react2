import './contact.css'

import { FaStar } from 'react-icons/fa';

export default function Contact(){
    return <>
           <h1
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            height:'10vh'
            }}
            className="text-uppercase mb-5"
          >
          Contact My
          </h1>
    
           <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
                  <FaStar size={40} color="withe" />
                </div>

                <form action="" className='w-75 m-auto'>

                    <div class="form-floating mb-3">
  <input type="text" className="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">full name</label>
</div>
<div class="form-floating">
  <input type="email" className="form-control" id="floatingPassword" placeholder="Password"/>
  <label for="floatingPassword">email</label>
</div>

<div class="form-floating mb-3">
  <input type="number" className="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">phone number</label>
</div>
<div class="form-floating">
  <input type="text" class="form-control" id="floatingPassword" placeholder="Password"/>
  <label for="floatingPassword">Massege</label>
</div>
                </form>

              <button className="btn btn-outline-success">Send</button>

    
    </>
}