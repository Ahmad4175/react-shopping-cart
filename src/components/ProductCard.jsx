import { useContext } from 'react'
import { CardContext } from '../context/CardContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CardContext)

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <h4>${product.price.toFixed(2)}</h4>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
