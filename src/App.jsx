import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import SignUp from './pages/SignUp.jsx'
import LogIn from './pages/LogIn.jsx'
import Wishlist from './pages/Wishlist.jsx'
import Cart from './pages/Cart.jsx'
import Footer from './components/Footer/Footer.jsx'


function App() {
  // const [wishlist, setWishlist] = useState([]);
  // const [cart, setCart] = useState([]);

  // const addToWishlist = (product) => {
  //   setWishlist(prevWishlist => [...prevWishlist, product]);
  // }
  // const addToCart = (product) => {
  //   setCart(prevCart => [...prevCart, product]);
  // }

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

  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/about' element={<About />} />
      <Route path='/signUp' element={<SignUp />} />
      <Route path='/login' element={<LogIn />} />
      <Route path='/wishlist' element={<Wishlist />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App
