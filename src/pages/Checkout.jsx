
import { useContext, useState } from 'react'
import { CardContext } from '../context/CardContext'

const Checkout = () => {
  const { cart, updateQuantity } = useContext(CardContext)
  const [success, setSuccess] = useState(false)

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (success) {
    return (
      <div className="checkout-success">
        <h1>Checkout Successful!</h1>
        <p>Thank you for shopping with us!</p>
      </div>
    )
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Price: ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  className="remove-btn"
                  onClick={() =>
                    updateQuantity(item.id, -item.quantity)
                  }
                >
                  Clear
                </button>
              </div>
            </div>
          ))}

          <h2 className="cart-total">
            Total: ${total.toFixed(2)}
          </h2>

          <button
            className="checkout-btn"
            onClick={() => setSuccess(true)}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  )
}

export default Checkout
