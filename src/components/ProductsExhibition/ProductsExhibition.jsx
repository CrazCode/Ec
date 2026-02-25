import './ProductsExhibition.css'

import CategoryTitle from '../CategoryTitle/CategoryTitle.jsx'
import Time from '../Time/Time.jsx';
import Controlers from '../Controlers/Controlers.jsx'
import Card from '../Card/Card.jsx';
import MainButton from '../MainButton/MainButton.jsx'
import Card2 from '../Card/Card2.jsx'
import Gallery from '../Gallery/Gallery.jsx'


function ProductsExhibition({categoryTitle, sectionheader, there_is_Time, sectionCard,
                             there_is_MainButton, MainButton_placing, there_is_Controlers,
                             word_products, there_is_hr, addToCart, addToWishlist, wishlist, cart}) {

  const products = {
    gaming_console_red: {
      id: 1,
      name: 'HAVIT HV-G92 Gamepad',
      image: 'src/assets/images/gaming-console-red.png',
      price: 120,
      prevPrice: 160,
      ratingStars: 'src/assets/icons/five-stars.svg',
      rating: 88,
      discount: '-40%',
    },
    keyboard: {
      id: 2,
      name: 'AK-900 Wired Keyboard',
      image: 'src/assets/images/keyboard.png',
      price: 960,
      prevPrice: 1160,
      ratingStars: 'src/assets/icons/four-stars.svg',
      rating: 75,
      discount: '-35%',
    },
    screen: {
      id: 3,
      name: 'IPS LCD Gaming Monitor',
      image: 'src/assets/images/screen.png',
      price: 370,
      prevPrice: 400,
      ratingStars: 'src/assets/icons/five-stars.svg',
      rating: 99,
      discount: '-30%',
    },
    chair: {
      id: 4,
      name: 'S-Series Comfort Chair',
      image: 'src/assets/images/chair.png',
      price: 375,
      prevPrice: 400,
      ratingStars: 'src/assets/icons/four-half-stars.svg',
      rating: 99,
      discount: '-25%',
    },
    bag: {
      id: 5,
      name: 'Gucci duffle bag',
      image: 'src/assets/images/bag.png',
      price: 960,
      prevPrice: 1200,
      ratingStars: 'src/assets/icons/four-half-stars.svg',
      rating: 85,
      discount: '',
    },
    coat: {
      id: 6,
      name: 'The north coat',
      image: 'src/assets/images/coat.png',
      price: 260,
      prevPrice: 360,
      ratingStars: 'src/assets/icons/four-stars.svg',
      rating: 75,
      discount: '-28%',
    },
    cpu_cooler: {
      id: 7,
      name: 'RGB liquid CPU Cooler',
      image: 'src/assets/images/cpu-cooler.png',
      price: 160,
      prevPrice: 170,
      ratingStars: 'src/assets/icons/four-half-stars.svg',
      rating: 65,
      discount: '',
    },
    bookshelf: {
      id: 8,
      name: 'Small Bookshelf',
      image: 'src/assets/images/bookshelf.png',
      price: 360,
      prevPrice: null,
      ratingStars: 'src/assets/icons/five-stars.svg',
      rating: 65,
      discount: '',
    },
    dog_food: {
      id: 9,
      name: 'Breed Dry Dog Food',
      image: 'src/assets/images/dog-food.png',
      price: 100,
      prevPrice: null,
      ratingStars: 'src/assets/icons/three-stars.svg',
      rating: 35,
      discount: '',
    },
    canon_camera: {
      id: 10,
      name: 'CANON EOS DSLR Camera',
      image: 'src/assets/images/canon-camera.png',
      price: 360,
      ratingStars: 'src/assets/icons/four-stars.svg',
      rating: 95,
    },
    laptop: {
      id: 11,
      name: 'ASUS FHD Gaming Laptop',
      image: 'src/assets/images/laptop.png',
      price: 700,
      ratingStars: 'src/assets/icons/five-stars.svg',
      rating: 325,
    },
    creams: {
      id: 12,
      name: 'Curology Product Set',
      image: 'src/assets/images/creams.png',
      price: 500,
      ratingStars: 'src/assets/icons/four-stars.svg',
      rating: 145,
    },
    kid_car: {
      id: 13,
      name: 'Curology Product Set',
      image: 'src/assets/images/kid-car.png',
      price: 960,
      ratingStars: 'src/assets/icons/five-stars.svg',
      rating: 65,
    },
    boots: {
      id: 14,
      name: 'Jr. Zoom Soccer Cleats',
      image: 'src/assets/images/boots.png',
      price: 1160,
      ratingStars: 'src/assets/icons/five-stars.svg',
      rating: 35,
    },
    gaming_console_black: {
      id: 15,
      name: 'GP11 Shooter USB Gamepad',
      image: 'src/assets/images/gaming-console-black.png',
      price: 660,
      ratingStars: 'src/assets/icons/four-half-stars.svg',
      rating: 55,
    },
    jacket: {
      id: 16,
      name: 'Quilted Satin Jacket',
      image: 'src/assets/images/jacket.png',
      price: 660,
      ratingStars: 'src/assets/icons/four-half-stars.svg',
      rating: 55,
    },
    playstation: 'src/assets/images/playstation.png',
    womens_collection: 'src/assets/images/womens-collection.png',
    speakers: 'src/assets/images/speakers.png',
    perfume: 'src/assets/images/perfume.png',
  }                            

  const categories = {
    phones: 'src/assets/icons/cellphone.svg',
    computers: 'src/assets/icons/computer.svg',
    smartwatch: 'src/assets/icons/smartwatch.svg',
    camera: 'src/assets/icons/camera.svg',
    headphones: 'src/assets/icons/headphone.svg',
    gaming: 'src/assets/icons/gaming.svg',
  }


  return (
    <div style={{position: 'relative', marginBottom: '160px'}}>
      <CategoryTitle categoryTitle={categoryTitle} />
      <div className="ProductsExhibition__time_and_controlers">
        <div style={{display: 'flex', flexDirection: 'row', gap: '80px'}}>
          <h1>{sectionheader}</h1>
          {there_is_Time && <Time />}
        </div>
        {there_is_Controlers && <Controlers />}
      </div>
      <div>
        {sectionCard === "today's" && <div style={{display: 'flex', flexDirection: 'row', gap: '20px',marginLeft: '10%', width: '90%', marginBottom: '40px'}}>
                                        <Card cardTitle={products.gaming_console_red.name} 
                                              price={products.gaming_console_red.price} 
                                              prevPrice={products.gaming_console_red.prevPrice} 
                                              rating={products.gaming_console_red.rating} 
                                              ratingStars={products.gaming_console_red.ratingStars}
                                              productImage={products.gaming_console_red.image} 
                                              discount={products.gaming_console_red.discount}
                                              addToCart={addToCart}
                                              addToWishlist={addToWishlist}
                                              wishlist={wishlist}
                                              cart={cart}
                                              id={products.gaming_console_red.id} />
                                        <Card cardTitle={products.keyboard.name} 
                                              price={products.keyboard.price} 
                                              prevPrice={products.keyboard.prevPrice} 
                                              rating={products.keyboard.rating} 
                                              ratingStars={products.keyboard.ratingStars}
                                              productImage={products.keyboard.image}
                                              discount={products.keyboard.discount}
                                              addToCart={addToCart}
                                              addToWishlist={addToWishlist}
                                              wishlist={wishlist}
                                              cart={cart}
                                              id={products.keyboard.id} />
                                        <Card cardTitle={products.screen.name} 
                                              price={products.screen.price} 
                                              prevPrice={products.screen.prevPrice} 
                                              rating={products.screen.rating} 
                                              ratingStars={products.screen.ratingStars}
                                              productImage={products.screen.image} 
                                              discount={products.screen.discount}
                                              addToCart={addToCart}
                                              addToWishlist={addToWishlist}
                                              wishlist={wishlist}
                                              cart={cart}
                                              id={products.screen.id} />
                                        <Card cardTitle={products.chair.name} 
                                              price={products.chair.price} 
                                              prevPrice={products.chair.prevPrice} 
                                              rating={products.chair.rating} 
                                              ratingStars={products.chair.ratingStars}
                                              productImage={products.chair.image} 
                                              discount={products.chair.discount}
                                              addToCart={addToCart}
                                              addToWishlist={addToWishlist}
                                              wishlist={wishlist}
                                              cart={cart}
                                              id={products.chair.id} />
                                        <Card cardTitle={products.chair.name} 
                                              price={products.chair.price} 
                                              prevPrice={products.chair.prevPrice} 
                                              rating={products.chair.rating} 
                                              ratingStars={products.chair.ratingStars}
                                              productImage={products.chair.image} 
                                              discount={products.chair.discount}
                                              addToCart={addToCart}
                                              addToWishlist={addToWishlist}
                                              wishlist={wishlist}
                                              cart={cart}
                                              id={products.chair.id} />
                                      </div>}
        {sectionCard === 'categories' && <div style={{display: 'flex', flexDirection: 'row', gap: '35px',marginLeft: '10%', width: '90%', marginBottom: '40px'}}>
                                          <Card2 categoryImage={categories.phones} categoryName={'Phones'} />
                                          <Card2 categoryImage={categories.computers} categoryName={'Computers'} />
                                          <Card2 categoryImage={categories.smartwatch} categoryName={'SmartWatch'} />
                                          <Card2 categoryImage={categories.camera} categoryName={'Camera'} isActive={true} />
                                          <Card2 categoryImage={categories.headphones} categoryName={'HeadPhones'} />
                                          <Card2 categoryImage={categories.gaming} categoryName={'Gaming'} />
                                        </div>}
        {sectionCard === 'best selling' && <div style={{display: 'flex', flexDirection: 'row', gap: '20px',marginLeft: '10%', width: '90%', marginBottom: '40px'}}>
                                            <Card cardTitle={products.coat.name} 
                                                  price={products.coat.price} 
                                                  prevPrice={products.coat.prevPrice} 
                                                  rating={products.coat.rating} 
                                                  ratingStars={products.coat.ratingStars}
                                                  productImage={products.coat.image}
                                                  addToCart={addToCart}/>
                                            <Card cardTitle={products.bag.name} 
                                                  price={products.bag.price} 
                                                  prevPrice={products.bag.prevPrice} 
                                                  rating={products.bag.rating} 
                                                  ratingStars={products.bag.ratingStars}
                                                  productImage={products.bag.image}
                                                  addToCart={addToCart} />
                                            <Card cardTitle={products.cpu_cooler.name} 
                                                  price={products.cpu_cooler.price} 
                                                  prevPrice={products.cpu_cooler.prevPrice} 
                                                  rating={products.cpu_cooler.rating} 
                                                  ratingStars={products.cpu_cooler.ratingStars}
                                                  productImage={products.cpu_cooler.image}
                                                  addToCart={addToCart} />
                                            <Card cardTitle={products.bookshelf.name} 
                                                  price={products.bookshelf.price} 
                                                  prevPrice={products.bookshelf.prevPrice}
                                                  rating={products.bookshelf.rating} 
                                                  ratingStars={products.bookshelf.ratingStars}
                                                  productImage={products.bookshelf.image}
                                                  addToCart={addToCart} />
                                          </div>}
        {sectionCard === 'explore our products' && <div style={{display: 'flex', flexDirection: 'row', gap: '50px', flexFlow: 'wrap', marginLeft: '10%', width: '90%', marginBottom: '40px'}}>
                                                      <Card cardTitle={products.dog_food.name} 
                                                            price={products.dog_food.price} 
                                                            rating={products.dog_food.rating} 
                                                            ratingStars={products.dog_food.ratingStars}
                                                            productImage={products.dog_food.image}
                                                            addToCart={addToCart}/>
                                                      <Card cardTitle={products.canon_camera.name} 
                                                            price={products.canon_camera.price} 
                                                            rating={products.canon_camera.rating} 
                                                            ratingStars={products.canon_camera.ratingStars}
                                                            productImage={products.canon_camera.image}
                                                            addToCart={addToCart}/>
                                                      <Card cardTitle={products.laptop.name} 
                                                            price={products.laptop.price} 
                                                            rating={products.laptop.rating} 
                                                            ratingStars={products.laptop.ratingStars}
                                                            productImage={products.laptop.image}
                                                            addToCart={addToCart}/>
                                                      <Card cardTitle={products.creams.name} 
                                                            price={products.creams.price} 
                                                            rating={products.creams.rating} 
                                                            ratingStars={products.creams.ratingStars}
                                                            productImage={products.creams.image}
                                                            addToCart={addToCart}/>
                                                      <Card cardTitle={products.kid_car.name} 
                                                            price={products.kid_car.price} 
                                                            rating={products.kid_car.rating} 
                                                            ratingStars={products.kid_car.ratingStars}
                                                            productImage={products.kid_car.image} 
                                                            addToCart={addToCart}
                                                            has_dots
                                                            dot_selected={'red'} />
                                                      <Card cardTitle={products.boots.name} 
                                                            price={products.boots.price} 
                                                            rating={products.boots.rating} 
                                                            ratingStars={products.boots.ratingStars}
                                                            productImage={products.boots.image} 
                                                            addToCart={addToCart}
                                                            has_dots
                                                            dot_selected={'yellow'} />
                                                      <Card cardTitle={products.gaming_console_black.name} 
                                                            price={products.gaming_console_black.price} 
                                                            rating={products.gaming_console_black.rating} 
                                                            ratingStars={products.gaming_console_black.ratingStars}
                                                            productImage={products.gaming_console_black.image} 
                                                            addToCart={addToCart}
                                                            has_dots
                                                            dot_selected={'black'} />
                                                      <Card cardTitle={products.jacket.name} 
                                                            price={products.jacket.price} 
                                                            rating={products.jacket.rating} 
                                                            ratingStars={products.jacket.ratingStars}
                                                            productImage={products.jacket.image} 
                                                            addToCart={addToCart}
                                                            has_dots
                                                            dot_selected={'dark blue'} />
                                                    </div>}
        {sectionCard === 'gallery' && <Gallery />}
      </div>
      {there_is_MainButton && <MainButton MainButton_placing={MainButton_placing} word_products={word_products} />}
      {there_is_hr && <hr style={{width: '80%', margin: '80px auto', backgroundColor: 'red'}}/>}
    </div>
  )
}

export default ProductsExhibition