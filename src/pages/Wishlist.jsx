
import ProductsExhibition from "../components/ProductsExhibition/ProductsExhibition.jsx"
import WishlistExhibtion from "../components/WishlistExhibition/WishlistExhibition.jsx"

function Wishlist() {
  return (
    <div>
      <WishlistExhibtion />
      <ProductsExhibition categoryTitle={"Just For You"} 
                          sectionCard={"today's"} 
                          there_is_MainButton />
    </div>
  )
}

export default Wishlist