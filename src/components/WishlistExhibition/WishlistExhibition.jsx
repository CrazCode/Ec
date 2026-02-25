



function WishlistExhibtion(wishlist, cart, addToCart, removeToTrash) {
  const ProductsInTheWishlist = wishlist
  const numOfProductsInTheWishlist = ProductsInTheWishlist.length

  return (
    <div>
      <div>Wishlist {`(${numOfProductsInTheWishlist})`}</div>
        {ProductsInTheWishlist.map((product) => {
          <div>
            <div key={product.id}>
              <img src={product.image} />
              <div onClick={() => addToCart(product)}>Add to Cart</div>
              <img src="src/assets/icons/trash.svg" onClick={() => removeToTrash(product.id)} />
            </div>
            <div>
              <h2>{product.name}</h2>
              <p>${product.price}&nbsp;<span>${product.prevPrice}</span></p>
            </div>
          </div>
        })}
    </div>
  )
}

export default WishlistExhibtion