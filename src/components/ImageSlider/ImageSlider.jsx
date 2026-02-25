import  './ImageSlider.css'

import { useState } from 'react'

function ImageSlider() {
  const [dot1Active, setDot1Active] = useState(true)
  const [dot2Active, setDot2Active] = useState(false)
  const [dot3Active, setDot3Active] = useState(false)
  const [dot4Active, setDot4Active] = useState(false)
  const [dot5Active, setDot5Active] = useState(false)

  if (!dot1Active && !dot2Active && !dot3Active && !dot4Active && !dot5Active) {
    setDot1Active(true)
  }

  return (
    <div className='ImageSlider__container'>
      <div className='ImageSlider__slider'>
        <div className='ImageSlider__info'>
          <div className='ImageSlider__iphone_icon'>
            <img src='https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'/>
            <p>iPhone 14 Series</p>
          </div>
          <h1>Up to 10% <br/>off Voucher</h1>
          <div className='ImageSlider__shop_now'>
            <p>Shop Now</p>
            <img src='src/assets/icons/arrow-right.svg' />
          </div>
        </div>
        <img src='src/assets/images/hero-image.png'/>
        <div className='ImageSlider__dots'>
          <div onClick={() => {setDot1Active(!dot1Active); setDot2Active(false); setDot3Active(false); setDot4Active(false); setDot5Active(false)}} className={dot1Active ? 'ImageSlider__dots_active' : 'ImageSlider__dots_inactive'}></div>
          <div onClick={() => {setDot2Active(!dot2Active); setDot1Active(false); setDot3Active(false); setDot4Active(false); setDot5Active(false)}} className={dot2Active ? 'ImageSlider__dots_active' : 'ImageSlider__dots_inactive'}></div>
          <div onClick={() => {setDot3Active(!dot3Active); setDot1Active(false); setDot2Active(false); setDot4Active(false); setDot5Active(false)}} className={dot3Active ? 'ImageSlider__dots_active' : 'ImageSlider__dots_inactive'}></div>
          <div onClick={() => {setDot4Active(!dot4Active); setDot1Active(false); setDot2Active(false); setDot3Active(false); setDot5Active(false)}} className={dot4Active ? 'ImageSlider__dots_active' : 'ImageSlider__dots_inactive'}></div>
          <div onClick={() => {setDot5Active(!dot5Active); setDot1Active(false); setDot2Active(false); setDot3Active(false); setDot4Active(false)}} className={dot5Active ? 'ImageSlider__dots_active' : 'ImageSlider__dots_inactive'}></div>
        </div>
      </div>
    </div>
  )
}

export default ImageSlider