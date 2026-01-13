
import { FaStar } from 'react-icons/fa';
import cabin from '../assets/cabin.png'
import cake from '../assets/cake.png'
import circus from '../assets/circus.png'

import game from '../assets/game.png'
import safe from '../assets/safe.png'
import submarine from '../assets/submarine.png'

import './por.css'

export default function Por(){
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
    Portfolio 
      </h1>

       <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
              <FaStar size={40} color="withe" />
            </div>




            <div className='image'>
                <img src={cabin} alt="" /> 
                <img src={cake} alt="" />
                <img src={circus} alt="" />
                <img src={game} alt="" />
                   <img src={safe} alt="" />
                <img src={submarine} alt="" />
            </div>


    
    </>
}