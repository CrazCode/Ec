
import ProductsSideMenu from '../components/ProductsSideMenu/ProductsSideMenu.jsx'
import ImageSlider from '../components/ImageSlider/ImageSlider.jsx'
import ProductsExhibition from '../components/ProductsExhibition/ProductsExhibition.jsx'
import Hero from '../components/Hero/Hero.jsx'
import Services from '../components/Services/Services.jsx'

function Home({addToCart, addToWishlist, wishlist, cart}) {

  const handleScroll = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
    <div style={{display: 'flex', flexDirection: 'row', marginBottom: '80px'}}>
      <ProductsSideMenu />
      <ImageSlider />
    </div>
    <ProductsExhibition categoryTitle={"Today's"} 
                        sectionheader={'Flash Sales'} 
                        sectionCard={"today's"} 
                        there_is_Time
                        there_is_Controlers
                        there_is_MainButton
                        word_products
                        there_is_hr 
                        addToCart={addToCart} 
                        addToWishlist={addToWishlist}
                        wishlist={wishlist} 
                        cart={cart}/>
    <ProductsExhibition categoryTitle={"Categories"} 
                        sectionheader={'Browse By Category'} 
                        sectionCard={'categories'} 
                        there_is_Controlers
                        word_products 
                        there_is_hr />
    <ProductsExhibition categoryTitle={"This Month"} 
                        sectionheader={'Best Selling Products'} 
                        sectionCard={'best selling'} 
                        there_is_MainButton 
                        MainButton_placing={'top_placing'}
                        addToCart={addToCart} 
                        />
    <Hero />
    <ProductsExhibition categoryTitle={"Our Products"}
                        sectionheader={'Explore Our Products'}
                        sectionCard={"explore our products"} 
                        there_is_Controlers
                        there_is_MainButton
                        word_products
                        addToCart={addToCart} 
                        />
    <ProductsExhibition categoryTitle={"Featured"}
                        sectionheader={'New Arrival'}
                        sectionCard={"gallery"} 
                         />
    <div style={{display: 'flex', flexDirection: 'row', margin: '0 10%', justifyContent: 'space-between',position:'relative'}}>
      <Services icon={'src/assets/icons/services.svg'} text_h1={'FREE AND FAST CELIVERY'} text_p={'Free delivery for all orders over $140'} />
      <Services icon={'src/assets/icons/services-2.svg'} text_h1={'24/7 CUSTOMER SERVICE'} text_p={'Friendly 24/7 customer support'} />
      <Services icon={'src/assets/icons/services-3.svg'} text_h1={'MONEY BACK GUARANTEE'} text_p={'We return money within 30 days'} />
      <div onClick={handleScroll} style={{backgroundColor:'#b1b1b1', borderRadius:'50%',width:'50px',height:'50px',display:'flex',placeItems:'center',placeContent:'center', position:'absolute',right:'-10%', bottom:'0', cursor: 'pointer'}}>
        <img style={{width:'40px', transform:'rotate(-90deg)'}} src='src/assets/icons/arrow-right.svg'/>
      </div>
    </div>
    </>
  )
}

export default Home