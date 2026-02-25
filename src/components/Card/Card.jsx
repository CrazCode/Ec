import styles from './card.module.css'
// import { useRef, useEffect, useState } from 'react';

function Card({cardTitle, price, prevPrice, rating, ratingStars, discount, productImage,
               has_dots, dot_selected, addToCart, id, addToWishlist}) {

  /*const [x, setX] = useState(0);

  const products = {
    gaming_console_red: 'src/assets/images/gaming-console-red.png',
    keyboard: 'src/assets/images/keyboard.png',
    screen: 'src/assets/images/screen.png',
    chair: 'src/assets/images/chair.png',
    bag: 'src/assets/images/bag.png',
    coat: 'src/assets/images/coat.png',
    cpu_cooler: 'src/assets/images/cpu-cooler.png',
    bookshelf: 'src/assets/images/bookshelf.png',
    dog_food: 'src/assets/images/dog-food.png',
    canon_camera: 'src/assets/images/canon-camera.png',
    laptop: 'src/assets/images/laptop.png',
    creams: 'src/assets/images/creams.png',
    kid_car: 'src/assets/images/kid-car.png',
    boots: 'src/assets/images/boots.png',
    gaming_console_black: 'src/assets/images/gaming-console-black.png',
    jacket: 'src/assets/images/jacket.png',
  }

  const elementRef = useRef(null);
  
  useEffect(() => {
      elementRef.current.attributes.src.value = products.bag
      console.log(elementRef.current)
  }, [x]);

  function changePhoto() {
    setX(x => x + 1)
    console.log(x)
  }*/
                

  return (
    <div className={styles.card}>
      <div>
        <img /*ref={elementRef} className="i"*/ src={productImage}/>
        {/* <div className={discount && styles.discount}>{discount}</div> */}
        <div className={discount ? styles.discount : styles.no_discount}>{discount}</div>
        <img onClick={() => addToWishlist(id)} src='src/assets/icons/heart.svg' />
        <img src='src/assets/icons/eye.svg' />
        <div className={styles.add_to_cart} onClick={() => addToCart(id)}>Add to Cart</div>
      </div>
      <div>
        <h1>{cardTitle}</h1>
        <p>${price} {prevPrice && <span>${prevPrice}</span>}</p>
        <div style={{display: 'flex', flexDirection: 'row', alignContentContent: 'center', marginTop: '-10px'}}>
          <img src={ratingStars} /><p>{`(${rating})`}</p>
        </div>
      </div>
      {(has_dots && dot_selected === 'red') &&
        <div className={styles.color_dots}>
          <div style={{backgroundColor: 'red'}}></div>
          <div /*onClick={changePhoto}*/></div>
        </div>}
      {(has_dots && dot_selected === 'yellow') &&
        <div className={styles.color_dots}>
          <div style={{backgroundColor: 'yellow'}}></div>
          <div></div>
        </div>}
      {(has_dots && dot_selected === 'black') &&
        <div className={styles.color_dots}>
          <div style={{backgroundColor: 'black'}}></div>
          <div></div>
        </div>}
      {(has_dots && dot_selected === 'dark blue') &&
        <div className={styles.color_dots}>
          <div style={{backgroundColor: '#213c3b'}}></div>
          <div></div>
        </div>}
    </div>
  )
}

export default Card