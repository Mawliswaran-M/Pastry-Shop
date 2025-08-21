import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import delicous from '../../Compoments/images/Delicious.png';
import './Hero.css';

export default function hero() {
  return (
    <div className='hero'>
        <div>
            <img className='img-fluid' src={delicous} alt="" width={1366} />
        </div>

    </div>
  )
}
