import product from '../data/product'
import ProductCard from '../components/ProductCard'

const Store = () => {
  return (
    <div className="store">
      <h1>Our Products</h1>

      <div className="product-list">
        {product.map(function(item) {
          return (
            <ProductCard
              key={item.id}
              product={item}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Store