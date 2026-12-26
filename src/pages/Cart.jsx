import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { CardContext } from '../context/CardContext'

const Cart = () => {
    const navigate = useNavigate()
    const { cart, updateQuantity } = useContext(CardContext)

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )

    return (
        <div className="cart">
            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is empty!</p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} alt={item.name} />

                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p>Price: ${item.price.toFixed(2)}</p>

                                <div className="quantity-controls">



                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                    >
                                        −
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                    >
                                        +
                                    </button>
                                </div>
                                <button
                                    className="remove-btn"
                                    onClick={() => updateQuantity(item.id, -item.quantity)}
                                >
                                    Remove
                                </button>
                            </div>

                            <h3 className="item-total">
                                ${(item.price * item.quantity).toFixed(2)}
                            </h3>
                        </div>
                    ))}

                    <h2 className="cart-total">
                        Total: ${total.toFixed(2)}
                    </h2>
                    <button
                        className="checkout-btn"
                        onClick={() => navigate('/checkout')}
                    >
                        Proceed to Checkout
                    </button>
                </>
            )}

        </div>
    )
}

export default Cart
